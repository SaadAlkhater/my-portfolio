/* ============================================================================
   earth.js — the rotating Earth from the GeoAI internal system's login screen.

   Ported from that system's React Earth canvas to a plain ES module.

   The shaders, geometry, materials, lighting, rotation rates and axial tilt are
   carried over unchanged. What was deliberately left behind, because it is the
   login page's background rather than the planet:

     - the Milky Way / starfield skybox spheres and both of their textures
     - the host element's radial-gradient backdrop
     - the radial mask that existed only to feather the opaque star rectangle
     - theme switching (this site is dark-only, and the sign-in screen is
       always the night composition anyway)

   The renderer runs with alpha:true and a zero clear alpha, so everything
   outside the planet is genuinely transparent and the page background shows
   through. No React, no build step: a plain ES module.
   ========================================================================== */

import * as THREE from './vendor/three.module.min.js';

const TEX = {
  day:      'assets/img/earth/day.jpg',
  night:    'assets/img/earth/night.jpg',
  clouds:   'assets/img/earth/clouds.jpg',
  specular: 'assets/img/earth/specular.jpg',
};

const EMERALD = new THREE.Color('#0e6e53');
const GOLD    = new THREE.Color('#c5a059');

/* The night composition, exactly as the sign-in screen uses it: sun low and
   raking from behind, so most of the disc is night and city lights carry it. */
const ATMOS = {
  sun: new THREE.Vector3(1.0, 0.2, 0.42).normalize(),
  halo: EMERALD.clone().lerp(new THREE.Color('#2f6fae'), 0.5),
  rim: EMERALD.clone(),
  exposure: 1.02,
  cloudOpacity: 0.36,
  ambient: 0.14,
};

const QUALITY = { sphere: 96, cloud: 72, atmos: 72, pixelRatio: 2 };

const surfaceVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const surfaceFragmentShader = /* glsl */ `
  uniform sampler2D dayMap;
  uniform sampler2D nightMap;
  uniform sampler2D specularMap;
  uniform vec3 sunDirection;
  uniform vec3 atmosphereColor;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // How lit this fragment is. The smoothstep widens the terminator into a
    // soft band instead of a hard day/night edge.
    float sunAmount = dot(normal, normalize(sunDirection));
    float dayMix = smoothstep(-0.18, 0.32, sunAmount);

    vec3 dayColor = texture2D(dayMap, vUv).rgb;
    vec3 nightColor = texture2D(nightMap, vUv).rgb;

    // City lights only survive where the sun has genuinely left.
    float nightMask = 1.0 - smoothstep(-0.25, 0.08, sunAmount);
    vec3 lights = nightColor * nightMask * 1.5;

    vec3 color = mix(vec3(0.0), dayColor, dayMix) + lights;

    // Water is the shiny part; the specular map is effectively a water mask.
    float water = texture2D(specularMap, vUv).r;
    vec3 halfway = normalize(normalize(sunDirection) + viewDir);
    float spec = pow(max(dot(normal, halfway), 0.0), 34.0) * water * dayMix;
    color += vec3(0.45, 0.62, 0.78) * spec * 0.55;

    // Emerald rim, strongest where the surface turns away from the camera.
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);
    color += atmosphereColor * fresnel * 0.55;

    color += atmosphereColor * 0.025;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const atmosphereVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const atmosphereFragmentShader = /* glsl */ `
  uniform vec3 glowColor;
  uniform vec3 sunDirection;

  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Rendered on back faces, so the falloff runs outward from the limb.
    float intensity = pow(0.72 - dot(normal, viewDir), 3.0);
    float sunAmount = smoothstep(-0.55, 0.65, dot(normal, normalize(sunDirection)));

    gl_FragColor = vec4(glowColor, 1.0) * intensity * (0.28 + sunAmount * 0.85);
  }
`;

function mountEarth(host) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // No WebGL is not an error worth surfacing. The host is marked instead, and
  // CSS draws a still planet from the night texture in the globe's place.
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    host.classList.add('is-fallback');
    return null;
  }

  const disposables = [];
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, QUALITY.pixelRatio));
  renderer.setSize(host.clientWidth, Math.max(host.clientHeight, 1));
  renderer.setClearAlpha(0);                    // transparent, no canvas backdrop
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = ATMOS.exposure;
  renderer.domElement.style.display = 'block';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();               // no background: stays null
  const camera = new THREE.PerspectiveCamera(
    32, host.clientWidth / Math.max(host.clientHeight, 1), 0.1, 100,
  );
  // Pulled back from the login screen's 3.35 so the whole halo fits inside a
  // contained box rather than bleeding off a full-screen background. The y
  // offset plus lookAt keeps the original's slight view-from-above without
  // pushing the globe off centre.
  const DISTANCE = 4.5;
  camera.position.set(0, 0.18, DISTANCE);
  camera.lookAt(0, 0, 0);

  // The planet fades in once all four textures have arrived (or failed), so
  // it never pops in half-textured. CSS owns the fade; see .hero-earth.is-ready.
  let pending = Object.keys(TEX).length;
  const settle = () => { if (--pending === 0) host.classList.add('is-ready'); };
  const loader = new THREE.TextureLoader();
  const load = (url, colorSpace) => {
    const tex = loader.load(url, settle, undefined, settle);
    if (colorSpace) tex.colorSpace = colorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    disposables.push(tex);
    return tex;
  };

  const sunDirection = ATMOS.sun.clone();

  /* Earth ------------------------------------------------------------------ */
  const earthGeometry = new THREE.SphereGeometry(1, QUALITY.sphere, QUALITY.sphere);
  const earthMaterial = new THREE.ShaderMaterial({
    uniforms: {
      dayMap:          { value: load(TEX.day, THREE.SRGBColorSpace) },
      nightMap:        { value: load(TEX.night, THREE.SRGBColorSpace) },
      specularMap:     { value: load(TEX.specular) },
      sunDirection:    { value: sunDirection },
      atmosphereColor: { value: ATMOS.rim.clone() },
    },
    vertexShader: surfaceVertexShader,
    fragmentShader: surfaceFragmentShader,
  });
  const earth = new THREE.Mesh(earthGeometry, earthMaterial);
  earth.rotation.z = THREE.MathUtils.degToRad(23.4);   // axial tilt
  scene.add(earth);
  disposables.push(earthGeometry, earthMaterial);

  /* Clouds ----------------------------------------------------------------- */
  const cloudTexture = load(TEX.clouds, THREE.SRGBColorSpace);
  const cloudGeometry = new THREE.SphereGeometry(1.012, QUALITY.cloud, QUALITY.cloud);
  const cloudMaterial = new THREE.MeshLambertMaterial({
    map: cloudTexture,
    alphaMap: cloudTexture,          // greyscale on black doubles as its own alpha
    transparent: true,
    opacity: ATMOS.cloudOpacity,
    depthWrite: false,
  });
  const clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
  clouds.rotation.z = earth.rotation.z;
  scene.add(clouds);
  disposables.push(cloudGeometry, cloudMaterial);

  // Clouds use a lit material; the surface and atmosphere are shader-driven.
  const sunLight = new THREE.DirectionalLight(0xffffff, 2.6);
  sunLight.position.copy(sunDirection).multiplyScalar(10);
  scene.add(sunLight);
  const fillLight = new THREE.AmbientLight(GOLD, ATMOS.ambient);
  scene.add(fillLight);

  /* Atmosphere ------------------------------------------------------------- */
  const atmosphereGeometry = new THREE.SphereGeometry(1.16, QUALITY.atmos, QUALITY.atmos);
  const atmosphereMaterial = new THREE.ShaderMaterial({
    uniforms: {
      glowColor:    { value: ATMOS.halo.clone() },
      sunDirection: { value: sunDirection },
    },
    vertexShader: atmosphereVertexShader,
    fragmentShader: atmosphereFragmentShader,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
  scene.add(new THREE.Mesh(atmosphereGeometry, atmosphereMaterial));
  disposables.push(atmosphereGeometry, atmosphereMaterial);

  /* Frame loop ------------------------------------------------------------- */
  const clock = new THREE.Clock();
  let frame = 0;
  let running = false;
  let onScreen = true;

  const render = () => {
    if (!running) return;
    frame = requestAnimationFrame(render);
    const delta = Math.min(clock.getDelta(), 0.1);

    if (!reduceMotion) {
      // ~90s per revolution: ambient, but unmistakable within a second or two.
      earth.rotation.y  += delta * 0.07;
      clouds.rotation.y += delta * 0.092;
    }
    renderer.render(scene, camera);
  };

  const start = () => {
    if (running || !onScreen || document.hidden) return;
    running = true;
    clock.getDelta();          // drop the idle gap so nothing jumps on resume
    render();
  };
  const stop = () => { running = false; cancelAnimationFrame(frame); };

  /* Resize ----------------------------------------------------------------- */
  const resize = () => {
    const w = host.clientWidth;
    const h = Math.max(host.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);

  // A backgrounded tab, or a hero scrolled past, has no business burning GPU.
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);

  const io = new IntersectionObserver((entries) => {
    onScreen = entries[0].isIntersecting;
    onScreen ? start() : stop();
  }, { threshold: 0 });
  io.observe(host);

  start();

  return function destroy() {
    stop();
    resizeObserver.disconnect();
    io.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    disposables.forEach((d) => d.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}

const host = document.getElementById('earth');
if (host) {
  const destroy = mountEarth(host);
  if (destroy) window.addEventListener('pagehide', destroy, { once: true });
}
