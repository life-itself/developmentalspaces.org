// The Archipelago map. Everything is positioned by hand on a 1200 x 800 sea.
// To add or move a place, edit the lists below. See docs/archipelago/adding-places.md.

// Islands: places you can go. `shape` is a cut-out from the Anna Atkins plates
// (assets/islands/NN.webp); `w` is the island's width on the map.
const archipelagoPlaces = [
  { id: "future-thinkers-smart-village", title: "Future Thinkers", location: "Canada", x: 88, y: 298, shape: "03", w: 15 },
  { id: "clear-sky-retreat-center", title: "Clear Sky", location: "Canada", x: 160, y: 330, shape: "10", w: 14 },
  { id: "the-alembic", title: "The Alembic", location: "California", x: 100, y: 512, shape: "13", w: 14 },
  { id: "monastic-academy", title: "Monastic Academy", location: "Vermont", x: 362, y: 382, shape: "01", w: 25 },
  { id: "sky-meadow-retreat", title: "Sky Meadow", location: "Vermont", x: 352, y: 440, shape: "07", w: 13 },
  { id: "brave-earth", title: "Brave Earth", location: "Costa Rica", x: 384, y: 650, shape: "09", w: 15 },
  { id: "emerge-lakefront", title: "Emerge Lakefront", location: "Sweden", x: 930, y: 190, shape: "12", w: 17 },
  { id: "life-itself-riverside-hub", title: "Riverside Hub", location: "Bergerac, France", x: 716, y: 398, shape: "02", w: 24 },
  { id: "feytopia", title: "Feÿtopia", location: "Burgundy, France", x: 776, y: 330, shape: "14", w: 16 },
  { id: "casa-tilo", title: "Casa Tilo", location: "near Barcelona, Spain", x: 808, y: 404, shape: "11", w: 15 },
  { id: "liminal-village", title: "Liminal Village", location: "Italy", x: 900, y: 378, shape: "05", w: 14 },
  { id: "transformational-connection-hub", title: "Connection Hub", location: "Portugal", x: 652, y: 462, shape: "15", w: 14 },
  { id: "traditional-dream-factory", title: "Traditional Dream Factory", location: "Portugal", x: 566, y: 494, shape: "04", w: 26 },
  { id: "tamera", title: "Tamera", location: "Portugal", x: 668, y: 524, shape: "08", w: 15 },
  { id: "auroville", title: "Auroville", location: "Tamil Nadu, India", x: 1060, y: 640, shape: "16", w: 15 },
];

// Centres: somewhere with energy but no island on the map yet. Drawn as a dotted shoal.
const archipelagoCentres = [
  { title: "Marin", x: 58, y: 452 },
  { title: "Asheville", x: 306, y: 548 },
  { title: "England", x: 676, y: 286 },
  { title: "Stockholm", x: 990, y: 150 },
  { title: "Bali", x: 1140, y: 692 },
];

// Names written on the water.
const archipelagoWaters = [
  { title: "The Rockies", x: 122, y: 256 },
  { title: "The Bay", x: 92, y: 412 },
  { title: "New England", x: 358, y: 338 },
  { title: "Blue Ridge", x: 312, y: 508 },
  { title: "Costa Rica", x: 384, y: 702 },
  { title: "Albion", x: 676, y: 246 },
  { title: "The Nordics", x: 955, y: 112 },
  { title: "Alentejo", x: 610, y: 584 },
  { title: "Tuscany", x: 982, y: 384 },
  { title: "Coromandel", x: 1060, y: 598 },
];

// Passages people travel, by island id or centre title.
const archipelagoPassages = [
  ["emerge-lakefront", "England"], ["emerge-lakefront", "feytopia"], ["England", "life-itself-riverside-hub"],
  ["life-itself-riverside-hub", "feytopia"], ["life-itself-riverside-hub", "casa-tilo"], ["casa-tilo", "liminal-village"],
  ["life-itself-riverside-hub", "transformational-connection-hub"], ["life-itself-riverside-hub", "monastic-academy"],
  ["monastic-academy", "Asheville"], ["the-alembic", "Asheville"], ["liminal-village", "auroville"], ["auroville", "Bali"],
];

(function() {
  // Must use getElementById, not querySelector('#map-hero svg').
  // Flowershow injects anchor-link SVGs into headings (class="w-5 h-5") which
  // appear earlier in the DOM and would be matched first by the generic selector.
  const NS = 'http://www.w3.org/2000/svg';
  const STATE_KEY = '__archipelagoMapObserver';
  const BASE = '/archipelago';
  const CREAM = '#efe7d8', PALE = '#cfe0ea';

  function svgEl(tag, attrs, parent, text) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (text) el.textContent = text;
    if (parent) parent.appendChild(el);
    return el;
  }

  function initMap() {
    const svg = document.getElementById('archipelago-map');
    if (!svg || svg.dataset.archipelagoInitialized === 'true') return false;
    const tooltip = document.getElementById('archipelago-tooltip') || document.querySelector('.map-tooltip');
    if (!tooltip) return false;

    svg.dataset.archipelagoInitialized = 'true';
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var defs = svgEl('defs', {}, svg);
    var grad = svgEl('radialGradient', { id: 'bg-gradient', cx: '50%', cy: '45%', r: '75%' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': '#1f6694' }, grad);
    svgEl('stop', { offset: '100%', 'stop-color': '#123a54' }, grad);
    // Shallows: soft discs merged into one pale, wobbly patch of water.
    var sh = svgEl('filter', { id: 'shallows', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
    svgEl('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '13', result: 'b' }, sh);
    svgEl('feColorMatrix', { in: 'b', mode: 'matrix', values: '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7', result: 'm' }, sh);
    svgEl('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.012', numOctaves: '3', seed: '5', result: 'n' }, sh);
    svgEl('feDisplacementMap', { in: 'm', in2: 'n', scale: '22', xChannelSelector: 'R', yChannelSelector: 'G' }, sh);
    var wob = svgEl('filter', { id: 'wobble', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
    svgEl('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.03', numOctaves: '3', seed: '7', result: 'n' }, wob);
    svgEl('feDisplacementMap', { in: 'SourceGraphic', in2: 'n', scale: '8', xChannelSelector: 'R', yChannelSelector: 'G' }, wob);

    svgEl('rect', { width: '1200', height: '800', fill: 'url(#bg-gradient)' }, svg);

    // Chart lines
    var grid = svgEl('g', { stroke: PALE, 'stroke-width': '0.6', opacity: '0.12', fill: 'none' }, svg);
    for (var i = 1; i < 8; i++) svgEl('path', { d: 'M' + (i * 150) + ',0 Q' + (i * 150 + (i - 4) * 14) + ',400 ' + (i * 150) + ',800' }, grid);
    for (var j = 1; j < 6; j++) svgEl('path', { d: 'M0,' + (j * 135) + ' Q600,' + (j * 135 + 26) + ' 1200,' + (j * 135) }, grid);

    // Shallows under islands and centres
    var shallows = svgEl('g', { filter: 'url(#shallows)', opacity: '0.1' }, svg);
    archipelagoPlaces.concat(archipelagoCentres).forEach(function(p) { svgEl('circle', { cx: p.x, cy: p.y, r: 26, fill: '#8fc3dc' }, shallows); });

    // Passages
    var at = {};
    archipelagoPlaces.forEach(function(p) { at[p.id] = p; });
    archipelagoCentres.forEach(function(p) { at[p.title] = p; });
    var lanes = svgEl('g', { fill: 'none', stroke: CREAM, 'stroke-width': '1', 'stroke-linecap': 'round', 'stroke-dasharray': '0.1 6', opacity: '0.4' }, svg);
    archipelagoPassages.forEach(function(pair, n) {
      var a = at[pair[0]], b = at[pair[1]]; if (!a || !b) return;
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, k = n % 2 ? 0.14 : -0.14;
      svgEl('path', { d: 'M' + a.x + ',' + a.y + ' Q' + (mx - dy * k) + ',' + (my + dx * k) + ' ' + b.x + ',' + b.y }, lanes);
    });

    // Names on the water
    archipelagoWaters.forEach(function(w) { svgEl('text', { class: 'water-label', x: w.x, y: w.y }, svg, w.title); });

    // Centres
    archipelagoCentres.forEach(function(c) {
      var g = svgEl('g', { transform: 'translate(' + c.x + ',' + c.y + ')', fill: CREAM, 'fill-opacity': '0.1', stroke: CREAM, 'stroke-opacity': '0.6', 'stroke-width': '0.9', 'stroke-dasharray': '1.5 3', filter: 'url(#wobble)' }, svg);
      svgEl('ellipse', { cx: -5, cy: -1, rx: 7, ry: 4 }, g);
      svgEl('ellipse', { cx: 7, cy: 3, rx: 4, ry: 2.5 }, g);
      svgEl('ellipse', { cx: 3, cy: -7, rx: 3, ry: 2 }, g);
      svgEl('text', { class: 'centre-label', x: c.x, y: c.y + 20 }, svg, c.title);
    });

    // Islands
    const tooltipName = tooltip.querySelector('.place-name');
    const tooltipLocation = tooltip.querySelector('.place-location');
    archipelagoPlaces.forEach(function(place) {
      var url = BASE + '/places/' + place.id;
      var a = svgEl('a', { href: url, target: '_top', class: 'island-group', 'aria-label': place.title + ', ' + place.location }, svg);
      var img = new Image();
      var node = svgEl('image', { href: BASE + '/assets/islands/' + place.shape + '.webp', x: place.x - place.w / 2, y: place.y - place.w / 2, width: place.w, height: place.w }, a);
      // Centre the cut-out once its real proportions are known, and put the label under it.
      var labelBg = svgEl('text', { class: 'island-label-bg', x: place.x, y: place.y + place.w / 2 + 12 }, a, place.title);
      var label = svgEl('text', { class: 'island-label', x: place.x, y: place.y + place.w / 2 + 12 }, a, place.title);
      img.onload = function() {
        var h = place.w * img.naturalHeight / img.naturalWidth;
        node.setAttribute('y', place.y - h / 2); node.setAttribute('height', h);
        labelBg.setAttribute('y', place.y + h / 2 + 12); label.setAttribute('y', place.y + h / 2 + 12);
      };
      img.src = BASE + '/assets/islands/' + place.shape + '.webp';
      // A generous invisible target, so small islands are easy to hit.
      svgEl('circle', { cx: place.x, cy: place.y, r: Math.max(16, place.w * 0.8), fill: 'transparent' }, a);

      a.addEventListener('mouseenter', function() {
        tooltipName.textContent = place.title;
        tooltipLocation.textContent = place.location;
        tooltip.classList.add('visible');
      });
      a.addEventListener('mousemove', function(e) {
        tooltip.style.left = (e.clientX + 16) + 'px';
        tooltip.style.top = (e.clientY - 10) + 'px';
      });
      a.addEventListener('mouseleave', function() { tooltip.classList.remove('visible'); });
      // A click opens the card; the card links on to the place's page.
      // Cmd/ctrl/middle click still open the page directly.
      a.addEventListener('click', function(e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        if (!openCard(place, a)) return;
        e.preventDefault(); e.stopPropagation();
        tooltip.classList.remove('visible');
      });
    });
    svg.addEventListener('click', closeCard);
    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeCard(); });
    var closeBtn = document.querySelector('#archipelago-card .card-close');
    if (closeBtn) closeBtn.addEventListener('click', closeCard);

    // Compass
    var compass = svgEl('g', { transform: 'translate(86,694)', stroke: PALE, 'stroke-width': '0.8', opacity: '0.4', fill: 'none' }, svg);
    svgEl('circle', { r: 20 }, compass);
    svgEl('path', { d: 'M0,-32 L3,-3 L32,0 L3,3 L0,32 L-3,3 L-32,0 L-3,-3 Z' }, compass);

    // Key
    svgEl('path', { d: 'M136,684 h40', fill: 'none', stroke: CREAM, 'stroke-width': '1', 'stroke-linecap': 'round', 'stroke-dasharray': '0.1 6', opacity: '0.55' }, svg);
    svgEl('text', { class: 'key-label', x: 186, y: 688 }, svg, 'passages people travel');
    svgEl('ellipse', { cx: 156, cy: 704, rx: 9, ry: 5, fill: 'none', stroke: CREAM, 'stroke-opacity': '0.6', 'stroke-width': '0.9', 'stroke-dasharray': '1.5 3' }, svg);
    svgEl('text', { class: 'key-label', x: 186, y: 708 }, svg, 'a centre, no island yet');

    // On a narrow screen the map is wider than the window: start on Europe.
    var hero = document.getElementById('map-hero');
    if (hero && hero.scrollWidth > hero.clientWidth) hero.scrollLeft = hero.scrollWidth * (730 / 1200) - hero.clientWidth / 2;

    return true;
  }

  var lastIsland = null;
  function closeCard() {
    var card = document.getElementById('archipelago-card');
    if (!card || card.hidden) return;
    card.hidden = true;
    if (lastIsland) lastIsland.focus({ preventScroll: true });
  }
  // Returns false when there is nothing to show, so the click falls through to the link.
  function openCard(place, island) {
    var card = document.getElementById('archipelago-card');
    var info = (typeof archipelagoInfo !== 'undefined' && archipelagoInfo[place.id]) || null;
    if (!card || !info) return false;
    lastIsland = island;
    var img = card.querySelector('.card-image');
    if (info.image) { img.hidden = false; img.src = info.image; } else { img.hidden = true; img.removeAttribute('src'); }
    card.querySelector('.card-name').textContent = info.title;
    card.querySelector('.card-meta').textContent = [info.location, info.type, info.founded ? 'since ' + info.founded : ''].filter(Boolean).join(' · ');
    card.querySelector('.card-blurb').textContent = info.blurb;
    card.querySelector('.card-more').href = BASE + '/places/' + place.id;
    var site = card.querySelector('.card-site');
    if (info.website) { site.hidden = false; site.href = info.website; } else { site.hidden = true; }
    card.hidden = false;
    // Beside the island on wide screens (a narrow screen pins it to the bottom in CSS).
    var r = island.querySelector('image').getBoundingClientRect();
    var W = window.innerWidth, H = window.innerHeight, cw = card.offsetWidth, ch = card.offsetHeight;
    var left = r.right + 18; if (left + cw > W - 12) left = r.left - cw - 18; if (left < 12) left = 12;
    var top = r.top + r.height / 2 - ch / 2; top = Math.max(12, Math.min(H - ch - 12, top));
    card.style.left = left + 'px'; card.style.top = top + 'px';
    card.querySelector('.card-more').focus({ preventScroll: true });
    return true;
  }

  function startObserver() {
    if (window[STATE_KEY]) return;
    const observer = new MutationObserver(() => { initMap(); });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    window[STATE_KEY] = observer;
  }

  initMap();
  startObserver();
})();
