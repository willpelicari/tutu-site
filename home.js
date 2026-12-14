// Feature wall on the Tutu/Toutou homes: open a tile, filter by category and, on phones, show the
// first tiles with a button for the rest. The tiles are already in the HTML, so the page reads fine
// without this script. Source of truth: petdia/store/site/home.js, copied by build_home.py.
;(function () {
  var grid = document.getElementById('tiles')
  var filters = document.getElementById('filters')
  var more = document.getElementById('wall-more')
  if (!grid) return

  // Links to #android open the Android step by step that sits folded in the test section.
  var android = document.getElementById('android')
  function openAndroid() { if (android) android.open = true }
  if (location.hash === '#android') openAndroid()
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#android"]')
    if (a) openAndroid()
  })

  grid.classList.add('short')
  grid.addEventListener('click', function (e) {
    var tile = e.target.closest('.tile')
    if (!tile) return
    tile.setAttribute('aria-expanded', tile.getAttribute('aria-expanded') === 'true' ? 'false' : 'true')
  })
  if (more) more.addEventListener('click', function () { grid.classList.remove('short') })
  if (!filters) return
  filters.hidden = false
  filters.addEventListener('click', function (e) {
    var btn = e.target.closest('button')
    if (!btn) return
    var key = btn.getAttribute('data-cat')
    filters.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false') })
    grid.classList.remove('short')
    grid.querySelectorAll('.tile').forEach(function (t) {
      t.classList.toggle('hide', key !== 'all' && t.getAttribute('data-cat') !== key)
    })
  })
})()
