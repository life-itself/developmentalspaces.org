---
layout: plain
title: Archipelago of Renaissance
description: "Mapping spaces of a regenerative, second renaissance culture"
image: /archipelago/assets/og-map.jpg
---

<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap" rel="stylesheet">

<style>
  :root {
    --archipelago-nav-offset: 4rem;
  }

  #map-hero {
    position: relative;
    width: 100%;
    height: calc(100vh - var(--archipelago-nav-offset));
    height: calc(100svh - var(--archipelago-nav-offset));
    min-height: clamp(500px, 72svh, 920px);
    background: #14405c;
    overflow: hidden;
  }

  #map-hero iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }

  .map-grain-overlay {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none;
    opacity: 0.06;
    z-index: 50;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-size: 256px 256px;
  }

  .map-title-overlay {
    position: absolute;
    top: 2rem;
    left: 3rem;
    z-index: 200;
    pointer-events: none;
  }

  .map-title-overlay h1 {
    font-family: 'Cormorant Garamond', serif;
    font-weight: 300;
    font-size: 3.5rem;
    color: #e8e0d0;
    letter-spacing: 0.08em;
    line-height: 1;
    margin: 0;
    padding: 0;
    border: none;
  }

  .map-title-overlay p {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-weight: 300;
    font-size: 1.1rem;
    color: rgba(232, 224, 208, 0.65);
    margin: 0.5rem 0 0 0;
  }

  .map-scroll-hint {
    position: absolute;
    bottom: 1.5rem;
    left: 50%;
    transform: translateX(-50%);
    z-index: 200;
    color: rgba(232, 224, 208, 0.4);
    font-family: 'Cormorant Garamond', serif;
    font-size: 0.85rem;
    text-align: center;
    pointer-events: none;
    letter-spacing: 0.08em;
    white-space: nowrap;
  }
  .arch-places { background: #f5f0e8; padding: 1.5rem 2rem 4rem; }
  .arch-places-inner { max-width: 1120px; margin: 0 auto; font-family: 'Cormorant Garamond', Georgia, serif; color: #2c3e50; }
  .arch-places h2, .arch-places h3, .about-inner h2 { font-family: 'Cormorant Garamond', Georgia, serif !important; font-weight: 400; color: #14405c; letter-spacing: 0.04em; margin: 0 0 0.5rem 0; border: none; padding: 0; }
  .arch-places h2 { font-size: 2.2rem; }
  .arch-places h3 { font-size: 1.6rem; margin-top: 3.5rem; }
  .arch-places h2 a, .arch-places h3 a, .about-inner h2 a { display: none; }
  .arch-lede { font-size: 1.2rem; font-weight: 300; line-height: 1.6; margin: 0 0 2rem 0; max-width: 40rem; }
  .arch-table { border-top: 1px solid rgba(20, 64, 92, 0.35); }
  .arch-head, .arch-row { display: grid; grid-template-columns: 96px minmax(0, 1fr) 15% 17% 3.5rem; gap: 0 1.25rem; align-items: center; }
  .arch-head { display: none; }
  .arch-row { padding: 0.75rem 0; border-bottom: 1px solid rgba(20, 64, 92, 0.14); text-decoration: none !important; color: inherit; }
  .arch-row > span { display: block; }
  .arch-th img, .arch-ph { display: block; width: 96px; height: 60px; object-fit: cover; object-position: top; border-radius: 2px; background: #14405c; filter: saturate(0.8); transition: filter 0.3s; }
  .arch-row:hover .arch-th img { filter: none; }
  .arch-ph { display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 50% 45%, #1f6694, #14405c); }
  .arch-ph img { width: auto; height: 62%; filter: none; border-radius: 0; background: none; object-fit: contain; }
  .arch-shoal { position: relative; background: radial-gradient(circle at 50% 45%, #2a6c96, #1d4f70); }
  .arch-shoal i { position: absolute; border: 1.2px dashed rgba(239, 231, 216, 0.6); border-radius: 50%; }
  .arch-shoal i:nth-child(1) { width: 22%; height: 22%; left: 36%; top: 40%; }
  .arch-shoal i:nth-child(2) { width: 12%; height: 13%; left: 55%; top: 56%; }
  .arch-shoal i:nth-child(3) { width: 8%; height: 9%; left: 50%; top: 24%; }
  .arch-name span { display: block; }
  .arch-t { font-size: 1.4rem; color: #14405c; line-height: 1.2; }
  .arch-row:hover .arch-t { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
  .arch-d { font-size: 1.02rem; color: #5b6b78; line-height: 1.4; margin-top: 0.1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .arch-where, .arch-kind { font-style: italic; font-size: 1.05rem; color: #5b6b78; line-height: 1.3; }
  .arch-since { font-size: 1.05rem; color: #5b6b78; text-align: right; }
  .arch-quiet .arch-th img, .arch-quiet .arch-ph { filter: saturate(0.4); opacity: 0.85; }
  .arch-quiet .arch-row:hover .arch-th img, .arch-quiet .arch-row:hover .arch-ph { filter: none; opacity: 1; }
  @media (min-width: 801px) { .arch-head { display: grid; font-style: italic; font-size: 0.98rem; color: #5b6b78; padding: 0 0 0.45rem; } .arch-head span:last-child { text-align: right; } }
  @media (max-width: 800px) {
    .arch-row { grid-template-columns: 72px minmax(0, 1fr); gap: 0 0.9rem; align-items: start; padding: 0.8rem 0; }
    .arch-th img, .arch-ph { width: 72px; height: 54px; }
    .arch-where { grid-column: 2; font-size: 1rem; margin-top: 0.15rem; }
    .arch-kind, .arch-since { display: none !important; }
    .arch-d { white-space: normal; display: -webkit-box !important; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .arch-t { font-size: 1.3rem; }
  }
  @media (max-width: 800px) { .arch-places { padding: 1rem 1.25rem 3rem; } }

  .about-section {
    background: #f5f0e8;
    padding: 5rem 2rem 2.5rem;
  }

  .about-inner {
    max-width: 680px;
    margin: 0 auto;
    font-family: 'Cormorant Garamond', Georgia, serif;
    color: #2c3e50;
  }

  .about-inner h2 {
    font-weight: 400;
    font-size: 2rem;
    letter-spacing: 0.04em;
    margin: 0 0 1.5rem 0;
    color: #14405c;
  }

  .about-inner p {
    font-size: 1.2rem;
    line-height: 1.8;
    margin-bottom: 1.25rem;
    font-weight: 300;
  }

  .about-inner a {
    color: #14405c;
    text-decoration: underline;
    text-decoration-color: rgba(20, 64, 92, 0.35);
    text-underline-offset: 3px;
  }

  .about-inner a:hover {
    text-decoration-color: #14405c;
  }

  .about-links {
    display: flex;
    gap: 2rem;
    margin-top: 2.5rem;
    flex-wrap: wrap;
  }

  .about-links a {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.1rem;
    color: #14405c;
    text-decoration: none;
    border-bottom: 1px solid rgba(20, 64, 92, 0.35);
    padding-bottom: 2px;
    letter-spacing: 0.05em;
    transition: border-color 0.2s;
  }

  .about-links a:hover {
    border-color: #14405c;
  }

  @supports (height: 100dvh) {
    #map-hero {
      height: calc(100dvh - var(--archipelago-nav-offset));
      min-height: clamp(500px, 72dvh, 920px);
    }
  }

  @media (max-width: 800px) {
    :root {
      --archipelago-nav-offset: 3.5rem;
    }

    #map-hero {
      min-height: clamp(460px, 78svh, 760px);
    }

    .map-title-overlay {
      top: 1rem;
      left: 1rem;
      right: 1rem;
    }

    .map-title-overlay h1 {
      font-size: clamp(2.25rem, 10vw, 3rem);
      letter-spacing: 0.06em;
    }

    .map-title-overlay p {
      font-size: 0.95rem;
      max-width: 18rem;
    }

    .map-scroll-hint {
      bottom: 1rem;
      font-size: 0.75rem;
    }

    .about-section {
      padding: 3.5rem 1.25rem 1.5rem;
    }

    .about-inner p {
      font-size: 1.08rem;
      line-height: 1.7;
    }
  }
</style>

<div id="map-hero">
  <iframe src="/archipelago/map.html" title="Archipelago map" loading="eager" referrerpolicy="no-referrer" scrolling="no"></iframe>
</div>

<div class="about-section">
  <div class="about-inner">
    <h2>What is Archipelago?</h2>
    <p>A curated map of places where a regenerative, second renaissance culture is seeding — intentional communities, retreat centres and living experiments scattered across the world.</p>
    <p>Not a comprehensive catalog, but a living constellation. Fewer, deeper profiles revealing the center of an emergent field. Each island distinct, together forming a visible geography of culture in motion.</p>
    <p>A collaboration of <a href="https://tuckerwalsh.substack.com">Tucker Walsh</a>, <a href="https://lifeitself.org/">Life Itself</a>, Marin Petrov, and <a href="https://coliven.com">Coliven</a>.</p>
    <div class="about-links">
      <a href="/archipelago/about">About &amp; FAQ →</a>
    </div>
  </div>
</div>

<section class="arch-places" id="places">
<div class="arch-places-inner">
<h2>The islands</h2>
<p class="arch-lede">14 places where this culture is taking root. Each one is an island on the map above.</p>
<div class="arch-table">
<div class="arch-head"><span></span><span>Place</span><span>Where</span><span>Kind</span><span>Since</span></div>
<a class="arch-row" href="/archipelago/auroville"><span class="arch-th"><img src="https://screenshotit.app/auroville.org" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Auroville</span><span class="arch-d">An international township in south India, founded in 1968 as an experiment in human unity, home to around 3,000 people from some 60 countries.</span></span><span class="arch-where">Tamil Nadu, India</span><span class="arch-kind">Township / Intentional Community</span><span class="arch-since">1968</span></a>
<a class="arch-row" href="/archipelago/brave-earth"><span class="arch-th"><img src="https://screenshotit.app/www.braveearth.com" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Brave Earth</span><span class="arch-d">A healing and regenerative community in Costa Rica.</span></span><span class="arch-where">Costa Rica</span><span class="arch-kind">Healing Community</span><span class="arch-since"></span></a>
<a class="arch-row" href="/archipelago/casa-tilo"><span class="arch-th"><img src="https://screenshotit.app/www.eltilo.casa" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Casa Tilo</span><span class="arch-d">A community and retreat space in Spain.</span></span><span class="arch-where">Spain</span><span class="arch-kind">Community / Retreat</span><span class="arch-since">2025</span></a>
<a class="arch-row" href="/archipelago/clear-sky-retreat-center"><span class="arch-th"><img src="https://screenshotit.app/www.clearskycenter.org" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Clear Sky Retreat Center</span><span class="arch-d">A meditation and retreat centre in the Canadian Rockies.</span></span><span class="arch-where">Canada</span><span class="arch-kind">Retreat Centre</span><span class="arch-since"></span></a>
<a class="arch-row" href="/archipelago/emerge-lakefront"><span class="arch-th"><img src="https://screenshotit.app/emergelakefront.org" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Emerge Lakefront</span><span class="arch-d">A metamodern gathering and community space in Sweden.</span></span><span class="arch-where">Sweden</span><span class="arch-kind">Community / Gathering Space</span><span class="arch-since">2024</span></a>
<a class="arch-row" href="/archipelago/feytopia"><span class="arch-th"><img src="https://screenshotit.app/feytopia.com" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Feytopia</span><span class="arch-d">A creative and intentional community in France.</span></span><span class="arch-where">France</span><span class="arch-kind">Intentional Community</span><span class="arch-since">2020</span></a>
<a class="arch-row" href="/archipelago/future-thinkers-smart-village"><span class="arch-th"><img src="https://screenshotit.app/futurethinkers.org/village" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Future Thinkers Smart Village</span><span class="arch-d">An intentional community and smart village in Canada.</span></span><span class="arch-where">Canada</span><span class="arch-kind">Intentional Community</span><span class="arch-since">2023</span></a>
<a class="arch-row" href="/archipelago/landwell"><span class="arch-th"><img src="/archipelago/assets/places/landwell.jpg" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Landwell</span><span class="arch-d">A 22-acre site in an old floodplain valley, run as a place to show regenerative living, cultural renewal and community resilience in practice.</span></span><span class="arch-where">Marin County, California</span><span class="arch-kind">Regenerative Demonstration Site</span><span class="arch-since"></span></a>
<a class="arch-row" href="/archipelago/life-itself-riverside-hub"><span class="arch-th"><img src="https://screenshotit.app/lifeitself.org/hubs/riverside" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Life Itself Riverside Hub</span><span class="arch-d">Life Itself's Riverside Hub in Bergerac, Dordogne, France. A space for conscious coliving, residencies, and practice.</span></span><span class="arch-where">Bergerac, France</span><span class="arch-kind">Praxis Hub / Coliving</span><span class="arch-since">2020</span></a>
<a class="arch-row" href="/archipelago/liminal-village"><span class="arch-th"><img src="https://screenshotit.app/liminalvillage.com" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Liminal Village</span><span class="arch-d">A regenerative village and community in Italy.</span></span><span class="arch-where">Italy</span><span class="arch-kind">Regenerative Village</span><span class="arch-since"></span></a>
<a class="arch-row" href="/archipelago/monastic-academy"><span class="arch-th"><img src="https://screenshotit.app/www.monasticacademy.com" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Monastic Academy</span><span class="arch-d">A contemplative training monastery in Vermont.</span></span><span class="arch-where">Vermont</span><span class="arch-kind">Monastery</span><span class="arch-since">2012</span></a>
<a class="arch-row" href="/archipelago/sky-meadow-retreat"><span class="arch-th"><span class="arch-ph"><img src="/archipelago/assets/islands/07.webp" alt="" loading="lazy" decoding="async" /></span></span><span class="arch-name"><span class="arch-t">Sky Meadow Retreat</span><span class="arch-d">A retreat space in Vermont.</span></span><span class="arch-where">Vermont</span><span class="arch-kind">Retreat</span><span class="arch-since">2023</span></a>
<a class="arch-row" href="/archipelago/tamera"><span class="arch-th"><img src="https://screenshotit.app/www.tamera.org" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Tamera</span><span class="arch-d">A peace research village and intentional community in southern Portugal.</span></span><span class="arch-where">Portugal</span><span class="arch-kind">Intentional Community</span><span class="arch-since">1995</span></a>
<a class="arch-row" href="/archipelago/traditional-dream-factory"><span class="arch-th"><img src="https://screenshotit.app/traditionaldreamfactory.com" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Traditional Dream Factory</span><span class="arch-d">A community and residency space in Portugal.</span></span><span class="arch-where">Portugal</span><span class="arch-kind">Community / Residency</span><span class="arch-since">2014</span></a>
</div>
<h3>Heard of, not yet vouched for</h3>
<p class="arch-lede">Places we have been pointed to, but where nobody we know has yet been and can vouch for them. They are not on the map. If you know one, tell us.</p>
<div class="arch-table arch-quiet">
<div class="arch-head"><span></span><span>Place</span><span>Where</span><span>Kind</span><span>Since</span></div>
<a class="arch-row" href="/archipelago/the-alembic"><span class="arch-th"><span class="arch-ph arch-shoal"><i></i><i></i><i></i></span></span><span class="arch-name"><span class="arch-t">The Alembic</span><span class="arch-d">A community and gathering space in California.</span></span><span class="arch-where">California</span><span class="arch-kind">Community / Gathering Space</span><span class="arch-since"></span></a>
<a class="arch-row" href="/archipelago/possibility-alliance"><span class="arch-th"><span class="arch-ph arch-shoal"><i></i><i></i><i></i></span></span><span class="arch-name"><span class="arch-t">Possibility Alliance</span><span class="arch-d">A radical simplicity community in Maine that has given up petroleum, electricity, and money. The Boston Globe wrote about it in 2019, though that link may now be dead.</span></span><span class="arch-where">Maine</span><span class="arch-kind">Intentional Community</span><span class="arch-since"></span></a>
</div>
<h3>Gatherings</h3>
<p class="arch-lede">Events rather than places you can stay year-round, so they are not on the map.</p>
<div class="arch-table arch-quiet">
<div class="arch-head"><span></span><span>Place</span><span>Where</span><span>Kind</span><span>Since</span></div>
<a class="arch-row" href="/archipelago/borderland"><span class="arch-th"><img src="https://screenshotit.app/www.theborderland.se" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">Borderland</span><span class="arch-d">A participatory, co-created festival in Sweden.</span></span><span class="arch-where">Sweden</span><span class="arch-kind">Festival</span><span class="arch-since"></span></a>
<a class="arch-row" href="/archipelago/realisation-festival"><span class="arch-th"><img src="https://screenshotit.app/realisationfestival.com" alt="" loading="lazy" decoding="async" /></span><span class="arch-name"><span class="arch-t">The Realisation Festival</span><span class="arch-d">A festival in the UK exploring consciousness, practice, and cultural emergence.</span></span><span class="arch-where">UK</span><span class="arch-kind">Festival</span><span class="arch-since"></span></a>
</div>
</div>
</section>
