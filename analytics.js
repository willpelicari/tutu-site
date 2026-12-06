// Google Analytics 4 for the Toutou sites (toutou.* in French and English, tutu.* in Portuguese). Toutou has no web GA property yet, so page views go to the
// portfolio's property, tagged with app_name, next to the other apps' pages.
;(function () {
  var PORTFOLIO_ID = 'G-0WP0NW5YH5'

  var host = window.location.hostname
  var isLocal = host === 'localhost' || host === '127.0.0.1' || host === '[::1]'
  var debug = /[?&]ga_debug\b/.test(window.location.search)

  window.dataLayer = window.dataLayer || []
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  // On a dev machine keep a no-op gtag, so callers never break.
  if (isLocal && !debug) {
    window.gtag = function () {}
    return
  }

  var s = document.createElement('script')
  s.async = true
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + PORTFOLIO_ID
  document.head.appendChild(s)

  gtag('js', new Date())
  gtag('set', 'user_properties', {
    preferred_language: (navigator.language || '').toLowerCase(),
    color_scheme:
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  })
  gtag('config', PORTFOLIO_ID, { app_name: 'toutou', debug_mode: debug || undefined })

  // Store and closed-test links are the clicks worth naming.
  document.addEventListener(
    'click',
    function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null
      if (!a) return
      var href = a.href
      var from = window.location.pathname
      var text = (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 100)
      var store = /apps\.apple\.com|testflight\.apple\.com/.test(href)
        ? 'app_store'
        : /play\.google\.com/.test(href)
          ? 'google_play'
          : ''
      if (store) {
        gtag('event', 'app_store_click', { store: store, app_name: 'toutou', link_url: href, link_text: text, from_page: from })
      } else if (/groups\.google\.com/.test(href)) {
        gtag('event', 'tester_group_click', { app_name: 'toutou', from_page: from })
      } else if (href.indexOf('mailto:') === 0) {
        gtag('event', 'contact_click', { method: 'email', app_name: 'toutou', link_text: text, from_page: from })
      }
    },
    true
  )
})()
