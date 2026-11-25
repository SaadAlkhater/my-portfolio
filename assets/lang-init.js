/* Sets the document language and direction before first paint, so the page
   never renders in the wrong direction and then flips.

   Arabic is the default deliberately: there is no browser-language detection.
   Only an explicit, previously saved choice of English overrides it. Loaded
   synchronously from <head>; it must stay tiny for that reason.

   The static HTML carries English source text, so the page is held invisible
   (class "i18n-pending") until i18n.js and script.js have rendered it in the
   chosen language. The timeout guarantees it is shown even if they fail. */
(function () {
  var lang = 'ar';
  try {
    if (localStorage.getItem('lang') === 'en') lang = 'en';
  } catch (e) {
    /* Private mode or blocked storage: fall through to the Arabic default. */
  }
  var el = document.documentElement;
  el.lang = lang;
  el.dir = lang === 'ar' ? 'rtl' : 'ltr';
  el.classList.add('i18n-pending');
  setTimeout(function () { el.classList.remove('i18n-pending'); }, 2500);
}());
