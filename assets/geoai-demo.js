/* ============================================================================
   geoai-demo.js — GeoAI Interface Demo

   A frontend-only, production-styled GIS dashboard built by Saad Alkhater (YS)
   as a visual showcase. It recreates the *interface concept* of an enterprise
   geospatial console: app shell, sidebar workspaces, a vector map, layer
   control, search, record tables, a detail panel and analytics.

   It is not a system. There is no API client, auth, data layer, endpoint, key
   or environment value anywhere in this file, and nothing here performs a
   network request. Leaflet is served from assets/vendor with no tile layer:
   every polygon, road and marker below is drawn from the synthetic constants
   in this file. All records, names, figures and coordinates are invented for
   the demo; the country outline is a deliberately simplified silhouette, not
   survey geometry.

   Every visible string comes from i18n.js (keys "gd.*"), so the dashboard
   follows the page language and re-renders in place when it changes.
   ========================================================================== */
(function () {
  'use strict';

  var t = window.I18n.t;

  /* ---- palette ---------------------------------------------------------- */
  var C = {
    emerald: '#01a077', deep: '#0e6e53', blue: '#3778f5',
    amber: '#d9a441', slate: '#64748b', ink: '#e9eef3'
  };

  /* ---- synthetic geography ---------------------------------------------- */
  /* Simplified national silhouette. Schematic backdrop only. */
  var OUTLINE = [
    [28.98,34.66],[29.35,34.95],[29.20,36.07],[29.79,36.50],[30.51,37.99],
    [31.19,38.80],[32.15,39.20],[31.99,40.40],[31.10,41.10],[30.45,42.08],
    [29.79,42.85],[29.10,44.72],[28.53,46.37],[28.54,47.45],[28.98,48.42],
    [28.53,48.83],[27.70,48.42],[27.34,49.30],[26.55,49.99],[25.72,50.19],
    [24.75,50.81],[24.58,51.60],[23.11,51.62],[22.70,55.21],[20.04,55.67],
    [19.99,52.00],[18.62,51.98],[17.35,47.47],[16.95,47.00],[17.42,45.22],
    [17.24,43.79],[16.65,43.19],[16.38,42.79],[17.63,42.31],[19.00,41.75],
    [19.99,40.55],[20.72,39.90],[21.98,39.03],[23.14,38.53],[24.60,37.20],
    [25.66,36.85],[26.71,36.15],[27.99,35.19],[28.98,34.66]
  ];

  /* Synthetic corridors, drawn as generic routes between named places. */
  var ROADS = [
    [[24.71,46.68],[25.35,45.30],[26.33,43.97],[27.52,41.69]],
    [[24.71,46.68],[24.15,47.33],[25.40,49.10],[26.43,50.10]],
    [[24.71,46.68],[23.10,44.20],[21.49,39.19]],
    [[21.49,39.19],[21.39,39.86],[21.27,40.42]],
    [[24.47,39.61],[24.09,38.06]],
    [[26.43,50.10],[27.01,49.66],[26.56,50.01]],
    [[18.22,42.51],[17.49,44.13]],
    [[28.38,36.57],[29.97,40.21],[30.98,41.04]]
  ];

  /* Synthetic district envelopes around the capital region. */
  var DISTRICTS = [
    [[24.95,46.45],[25.02,46.92],[24.78,47.05],[24.64,46.70],[24.78,46.42]],
    [[24.62,46.42],[24.70,46.78],[24.48,46.90],[24.36,46.55]],
    [[24.90,46.98],[25.06,47.35],[24.82,47.44],[24.72,47.08]]
  ];

  var CITIES = [
    ['Riyadh',24.71,46.68], ['Jeddah',21.49,39.19], ['Dammam',26.43,50.10],
    ['Medina',24.47,39.61], ['Mecca',21.39,39.86], ['Abha',18.22,42.51],
    ['Tabuk',28.38,36.57], ['Buraydah',26.33,43.97], ['Hail',27.52,41.69],
    ['Jubail',27.01,49.66], ['Taif',21.27,40.42], ['Yanbu',24.09,38.06],
    ['Najran',17.49,44.13], ['Al Kharj',24.15,47.33], ['Sakaka',29.97,40.21]
  ];

  /* Project names, area names and relative times are display text: they
     are filled in by localise() from i18n.js. `city` stays the stable key. */
  var PROJECT_COUNT = 24;
  var STATUSES = ['active','review','planned','complete'];
  function statusLabel(s) { return t('gd.status')[s]; }

  /* Deterministic hash: identical on every open, but well distributed, so
     the figures look organic rather than tidy and monotonic. */
  function seeded(i, m) {
    var x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return (x - Math.floor(x)) * m;
  }

  /* Weighted so the capital region dominates and statuses are uneven, the way
     a real portfolio of work looks. Uniform counts read as fabricated. */
  var CITY_MIX = [0,1,0,2,0,3,1,0,4,2,0,5,1,0,6,3,2,0,7,1,8,4,9,10];
  var STATUS_MIX = ['active','review','active','planned','active','complete','review','active',
                    'planned','active','review','complete','active','planned','active','review',
                    'complete','active','planned','review','active','complete','planned','active'];

  var PROJECTS = [];
  for (var pi = 0; pi < PROJECT_COUNT; pi++) PROJECTS.push(pi);
  PROJECTS = PROJECTS.map(function (i) {
    var city = CITIES[CITY_MIX[i]];
    var jitter = CITY_MIX[i] === 0 ? 0.5 : 0.24;   // spread out inside the capital region
    return {
      id: 'PRJ-' + String(101 + i * 7).slice(-3),
      idx: i,
      city: city[0],
      lat: city[1] + (seeded(i + 3, jitter * 2) - jitter),
      lng: city[2] + (seeded(i + 11, jitter * 2) - jitter),
      status: STATUS_MIX[i],
      records: 40 + Math.round(seeded(i + 5, 460)),
      layers: 2 + (i % 5),
      kind: 'project'
    };
  });

  /* Secondary point features, so the map carries real density. */
  var LOCATIONS = [];
  PROJECTS.forEach(function (p, i) {
    var n = 1 + (i % 3);
    for (var k = 0; k < n; k++) {
      LOCATIONS.push({
        id: p.id + '-L' + (k + 1),
        idx: i, n: k + 1,
        city: p.city, parent: p.id, kind: 'location',
        status: p.status,
        lat: p.lat + (seeded(i * 5 + k + 1, 0.5) - 0.25),
        lng: p.lng + (seeded(i * 7 + k + 2, 0.5) - 0.25)
      });
    }
  });

  var LAYERS = [
    { id:'projects',    on:true,  color:C.emerald },
    { id:'locations',   on:true,  color:C.blue },
    { id:'infra',       on:true,  color:'#5b7089' },
    { id:'survey',      on:true,  color:C.deep },
    { id:'boundaries',  on:true,  color:'rgba(1,160,119,.5)' },
    { id:'grid',        on:false, color:'rgba(120,140,160,.25)' },
    { id:'analysis',    on:false, color:C.amber }
  ];

  var BASEMAPS = [
    { id:'dark',  bg:'#070f14', land:'#0d1b1d', line:'rgba(1,160,119,.55)' },
    { id:'light', bg:'#dfe6ea', land:'#eef3f5', line:'rgba(14,110,83,.6)' },
    { id:'sat',   bg:'#05090c', land:'#16241c', line:'rgba(150,180,120,.45)' }
  ];

  var KPI = [
    { id:'projects',  value: PROJECTS.length },
    { id:'locations', value: 1482 },
    { id:'layers',    value: LAYERS.length },
    { id:'active',    value: PROJECTS.filter(function(p){return p.status==='active';}).length }
  ];

  var ALERT_LEVELS = ['warn', 'info', 'ok'];

  /* Writes the current language's display text onto the records, so search,
     tooltips, tables and charts all read one field. */
  function localise() {
    var names = t('gd.names'), ago = t('gd.ago'), cities = t('gd.cities');
    var layers = t('gd.layers'), bases = t('gd.basemaps');
    PROJECTS.forEach(function (p) {
      p.name = names[p.idx];
      p.area = cities[p.city];
      p.updated = ago[p.idx % 7];
    });
    LOCATIONS.forEach(function (r) {
      r.name = t('gd.node', { name: names[r.idx], n: r.n });
      r.area = cities[r.city];
    });
    LAYERS.forEach(function (l) { l.label = layers[l.id]; });
    BASEMAPS.forEach(function (b) { b.label = bases[b.id]; });
  }

  /* Counts keep Western digits in both languages, matching the rest of the
     site, rather than following the browser's own locale. */
  function num(n) { return Number(n).toLocaleString('en-US'); }

  /* ---- state ------------------------------------------------------------ */
  var host, map, view = 'gis', basemap = 'dark', query = '', filter = 'all', selected = null, bound = false;
  var groups = {}, mapEls = {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c];
    });
  }
  function layerOn(id) {
    var l = LAYERS.filter(function (x) { return x.id === id; })[0];
    return l && l.on;
  }
  function base() { return BASEMAPS.filter(function (b) { return b.id === basemap; })[0]; }

  function matches(p) {
    var q = query.trim().toLowerCase();
    // The English city key is searchable too, so "Riyadh" finds الرياض.
    var okQ = !q || (p.name + ' ' + p.id + ' ' + p.area + ' ' + p.city).toLowerCase().indexOf(q) !== -1;
    var okF = filter === 'all' || p.status === filter;
    return okQ && okF;
  }
  function shownProjects() { return PROJECTS.filter(matches); }
  function record(id) {
    return PROJECTS.concat(LOCATIONS).filter(function (r) { return r.id === id; })[0];
  }

  /* ---- icons (inline, no icon font) ------------------------------------- */
  var I = {
    grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    map:'M9 3 3 6v15l6-3 6 3 6-3V3l-6 3z M9 3v15 M15 6v15',
    chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
    folder:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    layers:'m12 3 9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5',
    report:'M7 3h8l5 5v13H7zM15 3v5h5M10 13h7M10 17h7',
    gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7.5 19.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 14V14a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 7.5l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8',
    bell:'M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M13.7 21a2 2 0 0 1-3.4 0',
    search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3'
  };
  function ico(d, cls) {
    return '<svg class="gd-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" ' +
           'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ' +
           'aria-hidden="true"><path d="' + d + '"/></svg>';
  }

  var NAV = [
    { group:'workspace', items:[
      { id:'overview',  icon:I.grid },
      { id:'gis',       icon:I.map },
      { id:'analytics', icon:I.chart }
    ]},
    { group:'data', items:[
      { id:'projects', icon:I.folder },
      { id:'layers',   icon:I.layers },
      { id:'reports',  icon:I.report }
    ]},
    { group:'system', items:[
      { id:'settings', icon:I.gear }
    ]}
  ];

  /* ---- shell ------------------------------------------------------------ */
  function shell() {
    return '' +
    '<div class="gd" data-base="' + basemap + '">' +
      '<header class="gd-top">' +
        '<div class="gd-brand">' +
          '<img src="assets/favicon.svg" alt="' + esc(t('gd.brandAlt')) + '" width="30" height="30">' +
          '<span><b>GeoAI</b><em>' + t('gd.brandSub') + '</em></span>' +
        '</div>' +
        '<div class="gd-search">' +
          ico(I.search) +
          '<input type="search" id="gdQ" dir="auto" placeholder="' + esc(t('gd.search')) + '" ' +
                 'value="' + esc(query) + '" aria-label="' + esc(t('gd.searchLabel')) + '">' +
          '<div class="gd-sugg" id="gdSugg" role="listbox" hidden></div>' +
        '</div>' +
        '<div class="gd-tools">' +
          '<button type="button" class="gd-icon" data-alerts="1" aria-label="' + esc(t('gd.alertsBtn')) + '">' +
            ico(I.bell) + '<i class="gd-dotmark"></i></button>' +
          '<span class="gd-chip gd-chip--warn">' + t('gd.synthetic') + '</span>' +
          '<span class="gd-chip">' + t('gd.demo') + '</span>' +
        '</div>' +
      '</header>' +

      '<div class="gd-body">' +
        '<nav class="gd-side" aria-label="' + esc(t('gd.workspaces')) + '">' +
          NAV.map(function (g) {
            return '<p class="gd-side-h">' + t('gd.navGroups')[g.group] + '</p>' +
              g.items.map(function (it) {
                return '<button type="button" class="gd-nav" data-view="' + it.id + '"' +
                  (it.id === view ? ' aria-current="page"' : '') + '>' +
                  ico(it.icon) + '<span>' + t('gd.nav')[it.id] + '</span></button>';
              }).join('');
          }).join('') +
          '<div class="gd-env">' +
            '<b>' + t('gd.env') + '</b>' +
            '<span><i></i>' + t('gd.envSub') + '</span>' +
          '</div>' +
        '</nav>' +
        '<main class="gd-work" id="gdWork"></main>' +
      '</div>' +

      '<footer class="gd-status">' +
        '<span id="gdCoord">' + coord(24.7136, 46.6753) + '</span>' +
        '<span id="gdZoom">' + t('gd.zoom', { z: 5 }) + '</span>' +
        '<span class="gd-sp"></span>' +
        '<span>' + t('gd.counts', { p: PROJECTS.length, l: LOCATIONS.length }) + '</span>' +
        '<span class="gd-ok"><i></i>' + t('gd.nominal') + '</span>' +
      '</footer>' +
    '</div>';
  }

  function coord(lat, lng) {
    return t('gd.coord', { lat: lat.toFixed(4), lng: lng.toFixed(4) });
  }

  /* ---- views ------------------------------------------------------------ */
  function kpiRow() {
    return '<div class="gd-kpis">' + KPI.map(function (k, i) {
      return '<div class="gd-kpi" style="--i:' + i + '">' +
        '<span class="gd-kpi-l">' + t('gd.kpi')[k.id] + '</span>' +
        '<b class="gd-kpi-v" data-count="' + k.value + '">0</b>' +
        '<span class="gd-kpi-d" dir="auto">' + t('gd.kpiDelta')[k.id] + '</span></div>';
    }).join('') + '</div>';
  }

  function overview() {
    return kpiRow() +
    '<div class="gd-ov">' +
      '<section class="gd-card gd-ov-map">' +
        '<div class="gd-ch"><h4>' + t('gd.coverage') + '</h4><span class="gd-mut">' + t('gd.sites', { n: PROJECTS.length }) + '</span></div>' +
        '<div class="gd-map" id="gdMap"></div>' +
      '</section>' +
      '<section class="gd-card">' +
        '<div class="gd-ch"><h4>' + t('gd.recent') + '</h4></div>' +
        '<div class="gd-feed">' + PROJECTS.slice(0, 6).map(function (p) {
          return '<button type="button" class="gd-fd" data-pick="' + p.id + '">' +
            '<i class="gd-st gd-st--' + p.status + '"></i>' +
            '<span><b>' + esc(p.name) + '</b><em>' + esc(t('gd.updatedAgo', { id: p.id, when: p.updated })) + '</em></span></button>';
        }).join('') + '</div>' +
      '</section>' +
      '<section class="gd-card">' +
        '<div class="gd-ch"><h4>' + t('gd.alertsH') + '</h4></div>' +
        '<div class="gd-alerts">' + t('gd.alerts').map(function (a, i) {
          return '<div class="gd-al gd-al--' + ALERT_LEVELS[i] + '"><b>' + esc(a[0]) + '</b><em>' + esc(a[1]) + '</em></div>';
        }).join('') + '</div>' +
      '</section>' +
    '</div>';
  }

  function gis() {
    return '<div class="gd-gis' + (selected ? ' has-sel' : '') + '">' +
      '<aside class="gd-lp" aria-label="' + esc(t('gd.layersH')) + '">' +
        '<p class="gd-lp-h">' + t('gd.layersH') + '</p>' +
        LAYERS.map(function (l) {
          return '<label class="gd-lyr"><input type="checkbox" data-layer="' + l.id + '"' +
            (l.on ? ' checked' : '') + '><i style="background:' + l.color + '"></i>' +
            '<span>' + l.label + '</span></label>';
        }).join('') +
        '<p class="gd-lp-h">' + t('gd.baseH') + '</p>' +
        BASEMAPS.map(function (b) {
          return '<label class="gd-lyr gd-lyr--r"><input type="radio" name="gdbase" data-base="' + b.id + '"' +
            (b.id === basemap ? ' checked' : '') + '><span>' + b.label + '</span></label>';
        }).join('') +
        '<div class="gd-filters">' +
          '<p class="gd-lp-h">' + t('gd.statusH') + '</p>' +
          '<div class="gd-fbtns">' +
            ['all'].concat(STATUSES).map(function (s) {
              return '<button type="button" class="gd-fb" data-filter="' + s + '" aria-pressed="' +
                (filter === s) + '">' + (s === 'all' ? t('gd.all') : statusLabel(s)) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</aside>' +

      '<div class="gd-mapwrap">' +
        '<div class="gd-map" id="gdMap"></div>' +
        '<div class="gd-legend">' +
          '<span><i style="background:' + C.emerald + '"></i>' + t('gd.layers').projects + '</span>' +
          '<span><i style="background:' + C.blue + '"></i>' + t('gd.layers').locations + '</span>' +
          '<span class="gd-mut">' + t('gd.legendNote') + '</span>' +
        '</div>' +
      '</div>' +

      '<aside class="gd-detail" id="gdDetail" aria-live="polite">' + detail() + '</aside>' +
    '</div>';
  }

  function detail() {
    var r = selected && record(selected);
    if (!r) {
      return '<div class="gd-empty gd-empty--tall">' + ico(I.map) +
        '<b>' + t('gd.noSel') + '</b><span>' + t('gd.noSelSub') + '</span></div>';
    }
    var rows = r.kind === 'project'
      ? [[t('gd.projectId'), r.id], [t('gd.area'), r.area], [t('gd.records'), num(r.records)],
         [t('gd.layersH'), r.layers], [t('gd.updated'), r.updated]]
      : [[t('gd.featureId'), r.id], [t('gd.parent'), r.parent], [t('gd.area'), r.area],
         [t('gd.type'), t('gd.surveyNode')], [t('gd.updated'), t('gd.syntheticV')]];
    return '<div class="gd-dt">' +
      '<span class="gd-dt-k">' + (r.kind === 'project' ? t('gd.project') : t('gd.location')) + '</span>' +
      '<h4>' + esc(r.name) + '</h4>' +
      '<p class="gd-dt-s"><i class="gd-st gd-st--' + r.status + '"></i>' + statusLabel(r.status) + '</p>' +
      '<dl>' + rows.map(function (x) {
        return '<div><dt>' + x[0] + '</dt><dd>' + esc(String(x[1])) + '</dd></div>';
      }).join('') + '</dl>' +
      '<button type="button" class="gd-btn" data-clear="1">' + t('gd.clear') + '</button>' +
    '</div>';
  }

  /* ---- charts (inline SVG) ---------------------------------------------- */
  function bars(data, color) {
    var max = Math.max.apply(null, data.map(function (d) { return d[1]; })) || 1;
    return '<div class="gd-bars">' + data.map(function (d, i) {
      return '<div class="gd-bar" style="--i:' + i + '">' +
        '<span class="gd-bar-l">' + esc(d[0]) + '</span>' +
        '<span class="gd-bar-t"><i style="width:' + (d[1] / max * 100).toFixed(1) + '%;background:' +
          (color || C.emerald) + '"></i></span>' +
        '<span class="gd-bar-v">' + d[1] + '</span></div>';
    }).join('') + '</div>';
  }

  function spark(values) {
    var max = Math.max.apply(null, values), min = Math.min.apply(null, values);
    var span = (max - min) || 1;
    var pts = values.map(function (v, i) {
      return [(i / (values.length - 1) * 300).toFixed(1), (72 - (v - min) / span * 58).toFixed(1)];
    });
    var d = 'M' + pts.map(function (p) { return p.join(' '); }).join(' L');
    return '<svg class="gd-spark" viewBox="0 0 300 80" preserveAspectRatio="none" role="img" ' +
      'aria-label="' + esc(t('gd.spark')) + '"><defs><linearGradient id="gdg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + C.emerald + '" stop-opacity=".28"/>' +
      '<stop offset="1" stop-color="' + C.emerald + '" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + d + ' L300 80 L0 80 Z" fill="url(#gdg)"/>' +
      '<path class="gd-spark-l" d="' + d + '" fill="none" stroke="' + C.emerald + '" stroke-width="2"/></svg>';
  }

  function analytics() {
    var byStatus = STATUSES.map(function (s) {
      return [statusLabel(s), PROJECTS.filter(function (p) { return p.status === s; }).length];
    });
    var byCity = {};
    PROJECTS.forEach(function (p) { byCity[p.area] = (byCity[p.area] || 0) + 1; });
    var cities = Object.keys(byCity).map(function (c) { return [c, byCity[c]]; })
      .sort(function (a, b) { return b[1] - a[1]; }).slice(0, 7);
    var byLayer = LAYERS.map(function (l, i) { return [l.label, 40 + Math.round(seeded(i + 2, 260))]; });

    return kpiRow() +
    '<div class="gd-an">' +
      '<section class="gd-card gd-an-wide">' +
        '<div class="gd-ch"><h4>' + t('gd.trend') + '</h4><span class="gd-mut">' + t('gd.trendSub') + '</span></div>' +
        '<div class="gd-pad">' + spark([12,18,15,22,28,24,31,27,35,33,40,38,44,41,49,46,52,50,57,54,61,58,66,63]) + '</div>' +
      '</section>' +
      '<section class="gd-card">' +
        '<div class="gd-ch"><h4>' + t('gd.projStatus') + '</h4></div>' +
        '<div class="gd-pad">' + bars(byStatus) + '</div>' +
      '</section>' +
      '<section class="gd-card">' +
        '<div class="gd-ch"><h4>' + t('gd.geo') + '</h4></div>' +
        '<div class="gd-pad">' + bars(cities, C.blue) + '</div>' +
      '</section>' +
      '<section class="gd-card gd-an-wide">' +
        '<div class="gd-ch"><h4>' + t('gd.layerStats') + '</h4><span class="gd-mut">' + t('gd.layerStatsSub') + '</span></div>' +
        '<div class="gd-pad">' + bars(byLayer, C.deep) + '</div>' +
      '</section>' +
    '</div>';
  }

  function table() {
    var rows = shownProjects();
    return '<div class="gd-tbar">' +
      '<div class="gd-fbtns">' + ['all'].concat(STATUSES).map(function (s) {
        return '<button type="button" class="gd-fb" data-filter="' + s + '" aria-pressed="' +
          (filter === s) + '">' + (s === 'all' ? t('gd.all') : statusLabel(s)) + '</button>';
      }).join('') + '</div>' +
      '<span class="gd-mut">' + t('gd.ofTotal', { n: rows.length, total: PROJECTS.length }) + '</span>' +
    '</div>' +
    '<div class="gd-card">' +
      '<div class="gd-tbl" role="table">' +
        '<div class="gd-tr gd-tr--h" role="row"><span>' + t('gd.project') + '</span><span>' + t('gd.colId') + '</span>' +
          '<span>' + t('gd.area') + '</span><span>' + t('gd.records') + '</span><span>' + t('gd.colStatus') + '</span></div>' +
        (rows.length ? rows.map(function (p) {
          return '<button type="button" class="gd-tr" role="row" data-pick="' + p.id + '">' +
            '<span><b>' + esc(p.name) + '</b></span><span class="gd-mono">' + esc(p.id) + '</span>' +
            '<span>' + esc(p.area) + '</span><span class="gd-mono">' + p.records + '</span>' +
            '<span><i class="gd-st gd-st--' + p.status + '"></i>' + statusLabel(p.status) + '</span></button>';
        }).join('') : '<p class="gd-empty">' + t('gd.noMatchFilter') + '</p>') +
      '</div>' +
    '</div>';
  }

  function layersView() {
    return '<div class="gd-card"><div class="gd-ch"><h4>' + t('gd.catalogue') + '</h4></div><div class="gd-tbl">' +
      '<div class="gd-tr gd-tr--h gd-tr--4"><span>' + t('gd.colLayer') + '</span><span>' + t('gd.colKey') + '</span>' +
        '<span>' + t('gd.colFeatures') + '</span><span>' + t('gd.colState') + '</span></div>' +
      LAYERS.map(function (l, i) {
        return '<div class="gd-tr gd-tr--4"><span><i class="gd-swatch" style="background:' + l.color + '"></i>' +
          l.label + '</span><span class="gd-mono" lang="en" dir="ltr">' + l.id + '</span>' +
          '<span class="gd-mono">' + (40 + Math.round(seeded(i + 2, 260))) + '</span>' +
          '<span>' + (l.on ? '<i class="gd-st gd-st--active"></i>' + t('gd.visible')
                           : '<i class="gd-st gd-st--planned"></i>' + t('gd.hidden')) + '</span></div>';
      }).join('') + '</div></div>';
  }

  function reports() {
    var when = t('gd.reportWhen');
    return '<div class="gd-card"><div class="gd-ch"><h4>' + t('gd.reports') + '</h4></div>' +
      '<div class="gd-feed">' + t('gd.reportNames')
        .map(function (r, i) {
          return '<div class="gd-fd gd-fd--static"><i class="gd-st gd-st--' + (i % 2 ? 'planned' : 'active') + '"></i>' +
            '<span><b>' + r + '</b><em>' + t('gd.generated', { when: when[i] }) + '</em></span></div>';
        }).join('') + '</div></div>';
  }

  function settings() {
    return '<div class="gd-card"><div class="gd-ch"><h4>' + t('gd.settings') + '</h4></div>' +
      '<div class="gd-pad gd-set">' +
        '<p>' + t('gd.settingsP') + '</p>' +
        '<dl><div><dt>' + t('gd.environment') + '</dt><dd>' + t('gd.demo') + '</dd></div>' +
        '<div><dt>' + t('gd.dataSource') + '</dt><dd>' + t('gd.dataSourceV') + '</dd></div>' +
        '<div><dt>' + t('gd.network') + '</dt><dd>' + t('gd.networkV') + '</dd></div>' +
        '<div><dt>' + t('gd.builtBy') + '</dt><dd>' + t('gd.builtByV') + '</dd></div></dl>' +
      '</div></div>';
  }

  /* ---- map -------------------------------------------------------------- */
  function drawMap() {
    var el = host.querySelector('#gdMap');
    if (!el || !window.L) return;
    var b = base();

    map = L.map(el, {
      attributionControl: false, zoomControl: false,
      minZoom: 4, maxZoom: 10, zoomSnap: 0.5, worldCopyJump: false
    });
    el.style.background = b.bg;
    // Leaflet's own zoom control ships English labels; give it ours.
    L.control.zoom({ zoomInTitle: t('gd.zoomIn'), zoomOutTitle: t('gd.zoomOut') }).addTo(map);

    groups = {};
    // Country silhouette + district envelopes
    groups.boundaries = L.layerGroup([
      L.polygon(OUTLINE, { color: b.line, weight: 1.2, fillColor: b.land, fillOpacity: 1 })
    ]);
    groups.survey = L.layerGroup(DISTRICTS.map(function (d) {
      return L.polygon(d, { color: 'rgba(1,160,119,.45)', weight: 1, dashArray: '4 4',
        fillColor: C.deep, fillOpacity: .16 });
    }));
    groups.infra = L.layerGroup(ROADS.map(function (r) {
      return L.polyline(r, { color: '#5b7089', weight: 1.4, opacity: .75 });
    }));
    groups.grid = L.layerGroup((function () {
      var g = [];
      for (var la = 16; la <= 32; la += 2) g.push(L.polyline([[la,34],[la,56]], { color:'rgba(120,140,160,.22)', weight:.6 }));
      for (var lo = 34; lo <= 56; lo += 2) g.push(L.polyline([[16,lo],[32,lo]], { color:'rgba(120,140,160,.22)', weight:.6 }));
      return g;
    }()));
    groups.analysis = L.layerGroup(CITIES.slice(0, 6).map(function (c, i) {
      return L.circle([c[1], c[2]], { radius: 60000 + i * 12000, color: C.amber, weight: 1,
        opacity: .5, fillColor: C.amber, fillOpacity: .06 });
    }));
    groups.locations = L.layerGroup(LOCATIONS.map(function (r) { return marker(r, 3.5, C.blue); }));
    groups.projects  = L.layerGroup(shownProjects().map(function (r) { return marker(r, 6, C.emerald); }));

    ['grid','boundaries','survey','infra','analysis','locations','projects'].forEach(function (k) {
      if (layerOn(k)) groups[k].addTo(map);
    });

    map.fitBounds(L.latLngBounds(OUTLINE), { padding: [24, 24] });
    map.on('mousemove', function (e) {
      var c = host.querySelector('#gdCoord');
      if (c) c.textContent = coord(e.latlng.lat, e.latlng.lng);
    });
    map.on('zoomend', function () {
      var z = host.querySelector('#gdZoom');
      if (z) z.textContent = t('gd.zoom', { z: map.getZoom() });
    });
  }

  function marker(r, radius, color) {
    var on = r.id === selected;
    var m = L.circleMarker([r.lat, r.lng], {
      radius: on ? radius + 4 : radius,
      color: on ? '#fff' : color, weight: on ? 2 : 1.2,
      fillColor: color, fillOpacity: on ? 1 : .6, className: 'gd-mk'
    });
    m.bindTooltip(r.name + ' · ' + r.area, { direction: 'top', offset: [0, -6] });
    m.on('click', function () { select(r.id); });
    return m;
  }

  function refreshMarkers() {
    if (!map || !groups.projects) return;
    [ ['projects', shownProjects(), 6, C.emerald], ['locations', LOCATIONS, 3.5, C.blue] ]
      .forEach(function (spec) {
        groups[spec[0]].clearLayers();
        spec[1].forEach(function (r) { groups[spec[0]].addLayer(marker(r, spec[2], spec[3])); });
      });
  }

  /* ---- interaction ------------------------------------------------------ */
  function select(id) {
    selected = (selected === id) ? null : id;
    if (view === 'gis') {
      var d = host.querySelector('#gdDetail');
      if (d) d.innerHTML = detail();
      host.querySelector('.gd-gis').classList.toggle('has-sel', !!selected);
      refreshMarkers();
      var r = selected && record(selected);
      if (r && map) map.setView([r.lat, r.lng], Math.max(map.getZoom(), 7), { animate: true });
      if (map) setTimeout(function () { map.invalidateSize(); }, 260);
    } else {
      view = 'gis'; render();
    }
  }

  function countUp() {
    host.querySelectorAll('[data-count]').forEach(function (el) {
      var target = +el.dataset.count, start = performance.now();
      (function step(now) {
        var t = Math.min((now - start) / 900, 1);
        el.textContent = num(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(step);
      })(start);
    });
  }

  var VIEWS = { overview: overview, gis: gis, analytics: analytics,
                projects: table, layers: layersView, reports: reports, settings: settings };

  function render() {
    var work = host.querySelector('#gdWork');
    if (map) { map.remove(); map = null; }
    work.innerHTML = (VIEWS[view] || overview)();
    host.querySelectorAll('.gd-nav').forEach(function (b) {
      if (b.dataset.view === view) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    host.querySelector('.gd').dataset.base = basemap;
    if (work.querySelector('#gdMap')) { drawMap(); setTimeout(function () { map && map.invalidateSize(); }, 60); }
    if (view === 'overview' || view === 'analytics') countUp();
  }

  function suggest() {
    var box = host.querySelector('#gdSugg');
    var q = query.trim().toLowerCase();
    if (!q) { box.hidden = true; box.innerHTML = ''; return; }
    var hits = PROJECTS.filter(function (p) {
      return (p.name + ' ' + p.id + ' ' + p.area + ' ' + p.city).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 6);
    box.innerHTML = hits.length
      ? hits.map(function (p) {
          return '<button type="button" role="option" data-pick="' + p.id + '">' +
            '<b>' + esc(p.name) + '</b><em>' + esc(p.id) + ' · ' + esc(p.area) + '</em></button>';
        }).join('')
      : '<p class="gd-empty">' + t('gd.noMatch') + '</p>';
    box.hidden = false;
  }

  function mount(el) {
    host = el;
    localise();
    host.innerHTML = shell();
    render();

    // The host element outlives each open/close, so its listeners are bound
    // once; reopening the demo never stacks duplicate handlers.
    if (bound) return;
    bound = true;

    host.addEventListener('click', function (e) {
      var t = e.target.closest('[data-view],[data-pick],[data-filter],[data-clear],[data-alerts]');
      if (!t) return;
      if (t.dataset.view) { view = t.dataset.view; render(); }
      else if (t.dataset.pick) {
        var box = host.querySelector('#gdSugg'); if (box) box.hidden = true;
        if (view !== 'gis') { selected = t.dataset.pick; view = 'gis'; render(); }
        else select(t.dataset.pick);
      }
      else if (t.dataset.filter) { filter = t.dataset.filter; render(); }
      else if (t.dataset.clear) { selected = null; select(null); }
      else if (t.dataset.alerts) { view = 'overview'; render(); }
    });

    host.addEventListener('change', function (e) {
      var lay = e.target.closest('[data-layer]');
      if (lay) {
        LAYERS.forEach(function (l) { if (l.id === lay.dataset.layer) l.on = lay.checked; });
        if (map && groups[lay.dataset.layer]) {
          lay.checked ? groups[lay.dataset.layer].addTo(map) : map.removeLayer(groups[lay.dataset.layer]);
        }
        return;
      }
      var b = e.target.closest('[data-base]');
      if (b) { basemap = b.dataset.base; render(); }
    });

    host.addEventListener('input', function (e) {
      if (e.target.id !== 'gdQ') return;
      query = e.target.value;
      suggest();
      if (view === 'gis') refreshMarkers();
      else if (view === 'projects') render();
    });
  }

  function destroy() {
    if (map) { map.remove(); map = null; }
    groups = {}; view = 'gis'; selected = null; query = ''; filter = 'all'; basemap = 'dark';
    if (host) host.innerHTML = '';
  }

  /* Language switch while the demo is open: rebuild it in place, keeping
     the current view, filter, query and selection. */
  window.I18n.onChange(function () {
    localise();
    if (!host || !host.querySelector('.gd')) return;
    if (map) { map.remove(); map = null; }
    host.innerHTML = shell();
    render();
  });

  window.GeoaiDemo = { mount: mount, destroy: destroy };
}());
