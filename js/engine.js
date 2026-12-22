/* ==========================================================================
   MOTOR MODULAR DEL CÓDICE DE NERGAL (js/engine.js)
   Renderiza dinámicamente cualquier tomo registrado en window.CODEX_VOLUMES.
   Soporta: Biblioteca de IX Tomos, Modo Folio / Crónica Continua, Buscador
   Global Multi-Tomo, Cartografía SVG, Simuladores, Bestiario Dual D&D y Galería.
   ========================================================================== */

(function () {
  'use strict';

  const VOLUMES = () =>
    Object.values(window.CODEX_VOLUMES || {}).sort((a, b) => a.order - b.order);

  const state = {
    view: 'library', // 'library' | 'reader'
    tomeId: null,
    folioMode: true, // true = Modo Libro/Folio pasa-páginas por defecto
    activeChapterIdx: 0,
    bestiaryView: 'lore', // 'lore' | 'rpg'
    bestiaryFilter: 'all',
    lightboxPlates: [],
    lightboxIdx: 0,
    searchIndex: []
  };

  // Referencias DOM principales
  const $ = (id) => document.getElementById(id);
  const elLibrary = $('libraryView');
  const elReader = $('readerView');
  const elStage = $('codexStage');
  const elRail = $('chapterRail');
  const elRailNav = $('railNav');
  const elScrim = $('drawerScrim');
  const elSwitcher = $('topbarTomeSwitcher');
  const elBtnMode = $('btnToggleMode');
  const elBtnTheme = $('btnToggleTheme');
  const elBtnMobileRail = $('btnMobileRail');

  // ========================================================================
  // 1. UTILIDADES Y GESTIÓN DE TEMA
  // ========================================================================
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applySavedTheme() {
    const saved = localStorage.getItem('codice-nergel-theme');
    const isParchment = saved === 'parchment';
    document.documentElement.classList.toggle('theme-parchment', isParchment);
    elBtnTheme.textContent = isParchment ? 'Obsidiana' : 'Pergamino';
  }

  function toggleTheme() {
    const next = !document.documentElement.classList.contains('theme-parchment');
    document.documentElement.classList.toggle('theme-parchment', next);
    localStorage.setItem('codice-nergel-theme', next ? 'parchment' : 'obsidian');
    elBtnTheme.textContent = next ? 'Obsidiana' : 'Pergamino';
  }

  function toggleMobileRail(open) {
    elRail.classList.toggle('is-open', open);
    elScrim.classList.toggle('is-open', open);
  }

  // ========================================================================
  // 2. CONSTRUCCIÓN DE ÍNDICE DE BÚSQUEDA GLOBAL (TODOS LOS TOMOS)
  // ========================================================================
  function buildGlobalSearchIndex() {
    const items = [];
    VOLUMES().forEach((v) => {
      items.push({
        tomeId: v.id,
        tomeLabel: v.numeral,
        chapterIdx: 0,
        title: v.title,
        sub: `${v.regionTag} · ${v.status}`
      });
      items.push({
        tomeId: v.id,
        tomeLabel: v.numeral,
        chapterIdx: 1,
        title: `Arquitectura y Estaciones · ${v.shortTitle}`,
        sub: v.architecture.seasonsTitle
      });
      v.dons.branches.forEach((d) => {
        items.push({
          tomeId: v.id,
          tomeLabel: v.numeral,
          chapterIdx: 2,
          title: `Don: ${d.title}`,
          sub: `${d.star} — ${d.motto}`,
          onJump: () => selectDonTab(v, d.key)
        });
      });
      items.push({
        tomeId: v.id,
        tomeLabel: v.numeral,
        chapterIdx: 3,
        title: v.people.title,
        sub: 'Biología, indumentaria y simulador interactivo'
      });
      Object.entries(v.politics.kingdoms).forEach(([kKey, k]) => {
        items.push({
          tomeId: v.id,
          tomeLabel: v.numeral,
          chapterIdx: 4,
          title: k.title,
          sub: `${k.houseName} · ${k.don}`,
          onJump: () => selectKingdom(v, kKey)
        });
      });
      v.politics.houses.forEach((h) => {
        items.push({
          tomeId: v.id,
          tomeLabel: v.numeral,
          chapterIdx: 4,
          title: h.name,
          sub: `${h.animal} · ${h.don}`,
          onJump: () => selectHouse(v, h.id)
        });
      });
      v.bestiary.creatures.forEach((c) => {
        items.push({
          tomeId: v.id,
          tomeLabel: v.numeral,
          chapterIdx: 6,
          title: c.name,
          sub: `${c.latin} · ${c.don} (${c.danger})`
        });
      });
      v.flora.species.forEach((f) => {
        items.push({
          tomeId: v.id,
          tomeLabel: v.numeral,
          chapterIdx: 7,
          title: f.name,
          sub: `Flora · ${f.tag}`
        });
      });
    });
    state.searchIndex = items;
  }

  // ========================================================================
  // 3. TOPBAR SWITCHER Y BIBLIOTECA (ATRIL DE LOS IX TOMOS)
  // ========================================================================
  function renderTopbarSwitcher() {
    const vols = VOLUMES();
    elSwitcher.innerHTML =
      `<button type="button" class="tome-pill ${state.view === 'library' ? 'is-active' : ''}" data-nav="library">Atril (IX)</button>` +
      vols
        .map(
          (v) =>
            `<button type="button" class="tome-pill ${state.view === 'reader' && state.tomeId === v.id ? 'is-active' : ''}" data-nav="${v.id}">${v.numeral} · ${esc(v.shortTitle)}</button>`
        )
        .join('');

    elSwitcher.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.nav;
        if (target === 'library') openLibrary();
        else openTome(target, 0);
      });
    });
  }

  function openLibrary(pushHash = true) {
    state.view = 'library';
    document.documentElement.setAttribute('data-tome', 'namtar');
    elLibrary.classList.remove('is-hidden');
    elReader.classList.add('is-hidden');
    elBtnMode.classList.add('is-hidden');
    elBtnMobileRail.classList.add('is-hidden');
    toggleMobileRail(false);
    renderTopbarSwitcher();
    renderLibraryView();
    if (pushHash) history.replaceState(null, '', '#atril');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderLibraryView() {
    const meta = window.CODEX_META;
    const vols = VOLUMES();

    elLibrary.innerHTML = `
      <div class="library-hero">
        <div class="library-hero-split">
          <div class="library-hero-copy">
            <div class="ornate-kicker">${esc(meta.edition)}</div>
            <h1 class="library-h1">${esc(meta.title)}</h1>
            <p class="library-lead">${esc(meta.intro)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;padding-top:0.25rem;">
              ${vols
                .map(
                  (v, i) =>
                    `<button type="button" class="ui-btn ${i === 0 ? 'is-accent' : ''}" data-open-tome="${v.id}">Abrir ${esc(v.numeral)}: ${esc(v.shortTitle)} →</button>`
                )
                .join('')}
            </div>
            <div class="library-meta-row">
              <span><strong>Nomenclatura oficial:</strong> ${meta.nomenclature.join(' · ')}</span>
              <span><strong>Láminas integradas:</strong> 17 ilustraciones AAA</span>
              <span><strong>Formato:</strong> Novela y Mesa (Rol / D&amp;D)</span>
            </div>
          </div>
          <div class="library-hero-art">
            ${meta.heroArt
              .map(
                (art, idx) => `
              <div style="position:relative;overflow:hidden;">
                <img src="${art.src}" alt="${esc(art.label)}" />
                <span class="hero-art-label" style="${idx === 0 ? 'top:0.85rem;' : 'bottom:0.85rem;'}">${esc(art.label)}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="shelf-header">
        <div>
          <div class="ornate-kicker">Volúmenes Publicados y Navegables</div>
          <h2 class="shelf-title">Tomos Abiertos en el Archivo</h2>
        </div>
        <span style="font-family:var(--font-ui);font-size:0.78rem;color:var(--ink-muted);">
          Haz clic en cualquier volumen para abrirlo en Modo Folio o Crónica Continua
        </span>
      </div>

      <div class="tome-grid-featured">
        ${vols
          .map(
            (v) => `
          <article class="tome-card-major" data-open-tome="${v.id}" tabindex="0" role="button" aria-label="Abrir ${esc(v.numeral)}: ${esc(v.title)}">
            <div class="tome-cover-wrap">
              <img src="${v.heroImage}" alt="${esc(v.heroAlt)}" />
              <div class="tome-cover-scrim">
                <span class="tome-numeral">${esc(v.numeral)} · ${esc(v.status)}</span>
                <h3 class="tome-cover-title">${esc(v.title)}</h3>
              </div>
            </div>
            <div class="tome-card-body">
              <p class="tome-card-desc">${esc(v.summary)}</p>
              <div class="tome-card-stats">
                ${v.kpis.map((k) => `<span class="tome-stat-tag">${esc(k.value)} · ${esc(k.label)}</span>`).join('')}
              </div>
              <div class="tome-card-cta">
                <span>Explorar ${esc(v.numeral)}</span>
                <span>Leer Códice →</span>
              </div>
            </div>
          </article>`
          )
          .join('')}
      </div>

      <div class="shelf-header">
        <div>
          <div class="ornate-kicker">Arquitectura Modular Extensible · Tomos III al IX</div>
          <h2 class="shelf-title">Regiones en Preparación del Continente</h2>
        </div>
        <span style="font-family:var(--font-ui);font-size:0.76rem;color:var(--ink-muted);">
          Cada región se añadirá como módulo independiente en <code>data/</code>
        </span>
      </div>

      <div class="tome-grid-upcoming">
        ${meta.upcomingTomes
          .map(
            (u) => `
          <div class="tome-card-sealed">
            <div class="tome-sealed-top">
              <span style="color:var(--accent);font-weight:600;">${esc(u.numeral)}</span>
              <span>En archivo</span>
            </div>
            <h3 class="tome-sealed-name">${esc(u.region)}</h3>
            <div style="font-family:var(--font-ui);font-size:0.72rem;color:var(--ink-muted);">${esc(u.zone)} · ${esc(u.stars)}</div>
            <p class="tome-sealed-meta">${esc(u.teaser)}</p>
          </div>`
          )
          .join('')}
      </div>
    `;

    elLibrary.querySelectorAll('[data-open-tome]').forEach((node) => {
      const go = () => openTome(node.dataset.openTome, 0);
      node.addEventListener('click', go);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          go();
        }
      });
    });
  }

  // ========================================================================
  // 4. COLECTOR DE LÁMINAS DE UN TOMO PARA GALERÍA Y LIGHTBOX
  // ========================================================================
  function collectVolumePlates(v) {
    const plates = [];
    const seen = new Set();
    const pushPlate = (src, code, title, caption) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      plates.push({ src, code, title, caption });
    };
    pushPlate(v.heroImage, `${v.numeral} · Portada`, v.title, v.heroCaption);
    if (v.architecture.plate) {
      const p = v.architecture.plate;
      pushPlate(p.src, p.code, p.title, p.caption);
    }
    if (v.people.plate) {
      const p = v.people.plate;
      pushPlate(p.src, p.code, p.title, p.caption);
    }
    if (v.politics.plate) {
      const p = v.politics.plate;
      pushPlate(p.src, p.code, p.title, p.caption);
    }
    v.bestiary.creatures.forEach((c) => {
      pushPlate(c.img, c.plateCode || 'Bestiario', `${c.name} (${c.don})`, c.body);
    });
    if (v.flora.plate) {
      const p = v.flora.plate;
      pushPlate(p.src, p.code, p.title, p.caption);
    }
    return plates;
  }

  function renderPlateFigure(plate) {
    if (!plate) return '';
    return `
      <figure class="plate-figure">
        <div class="plate-stage" data-lb-src="${plate.src}">
          <img src="${plate.src}" alt="${esc(plate.title)}" loading="lazy" />
          <span class="plate-badge">${esc(plate.code)}</span>
          <span class="plate-zoom-hint">Ampliar lámina ⤢</span>
        </div>
        <figcaption class="plate-caption">
          <span>${esc(plate.caption)}</span>
        </figcaption>
      </figure>`;
  }

  // ========================================================================
  // 5. MAPAS CARTOGRÁFICOS SVG POR REGIÓN (EXTENSIBLE)
  // ========================================================================
  const MAP_RENDERERS = {
    'namtar-5-kingdoms': () => `
      <svg viewBox="0 0 560 400" role="img" aria-label="Mapa cartográfico de los Cinco Reinos de Namtar">
        <defs>
          <pattern id="seaHatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="12" stroke="var(--rule-subtle)" stroke-width="1" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="560" height="400" fill="var(--bg-inset)" rx="4" />
        <rect x="445" y="12" width="105" height="376" fill="url(#seaHatch)" opacity="0.55" />
        <rect x="12" y="334" width="536" height="56" fill="url(#seaHatch)" opacity="0.55" />

        <!-- Fronteras geográficas -->
        <text x="235" y="27" text-anchor="middle" fill="var(--ink-muted)" font-size="10" font-family="var(--font-ui)" letter-spacing="2.2">FRONTERA NORTE · AURUM CRUOR Y CELESTIS</text>
        <text x="498" y="185" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5" font-family="var(--font-ui)" transform="rotate(90 498 185)" letter-spacing="1.6">MAR BLANCO (OSTEON DEI)</text>
        <text x="240" y="372" text-anchor="middle" fill="var(--ink-muted)" font-size="10" font-family="var(--font-ui)" letter-spacing="1.8">MAR AUSTRAL · RUTA A QUEER Y LIBITINA</text>

        <!-- REINO I: VARGAZ (NORTE EXTENSO) -->
        <path id="map-vargaz" class="map-region" data-kingdom="vargaz"
          d="M 55 46 L 425 46 L 432 128 L 285 138 L 155 128 L 48 118 Z"
          fill="#c8a45c" fill-opacity="0.22" stroke="var(--rule-strong)" stroke-width="1.5" />
        <text x="236" y="88" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-display)" font-size="13" font-weight="700" pointer-events="none">I · REINO DEL NORTE</text>
        <text x="236" y="106" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-ui)" font-size="10" pointer-events="none">Casa Vargaz · Sierpe (Guerra)</text>

        <!-- REINO II: KORMAC (AGUJAS OCCIDENTALES) -->
        <path id="map-kormac" class="map-region" data-kingdom="kormac"
          d="M 48 118 L 155 128 L 166 248 L 62 254 L 38 188 Z"
          fill="#7c8db5" fill-opacity="0.22" stroke="var(--rule-strong)" stroke-width="1.5" />
        <text x="104" y="182" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-display)" font-size="11.5" font-weight="700" pointer-events="none">II · AGUJAS</text>
        <text x="104" y="198" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-ui)" font-size="9.5" pointer-events="none">Casa Kormac</text>

        <!-- REINO III: DRAVIK (CORDILLERA CENTRAL) -->
        <path id="map-dravik" class="map-region" data-kingdom="dravik"
          d="M 155 128 L 285 138 L 292 246 L 166 248 Z"
          fill="#57a47f" fill-opacity="0.22" stroke="var(--rule-strong)" stroke-width="1.5" />
        <text x="226" y="185" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-display)" font-size="11.5" font-weight="700" pointer-events="none">III · CORDILLERA</text>
        <text x="226" y="201" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-ui)" font-size="9.5" pointer-events="none">Casa Dravik (Forjas)</text>

        <!-- REINO IV: MÓRVAL (GRUTAS Y RISCOS ORIENTALES) -->
        <path id="map-morval" class="map-region" data-kingdom="morval"
          d="M 285 138 L 432 128 L 435 244 L 292 246 Z"
          fill="#a57bd4" fill-opacity="0.22" stroke="var(--rule-strong)" stroke-width="1.5" />
        <text x="362" y="185" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-display)" font-size="11.5" font-weight="700" pointer-events="none">IV · GRUTAS</text>
        <text x="362" y="201" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-ui)" font-size="9.5" pointer-events="none">Casa Mórval (Galápago)</text>

        <!-- REINO V: SYRAK (COSTA AUSTRAL EXTENSA) -->
        <path id="map-syrak" class="map-region" data-kingdom="syrak"
          d="M 62 254 L 166 248 L 292 246 L 435 244 L 420 326 L 82 326 Z"
          fill="#5a95d1" fill-opacity="0.22" stroke="var(--rule-strong)" stroke-width="1.5" />
        <text x="246" y="286" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-display)" font-size="13" font-weight="700" pointer-events="none">V · REINO AUSTRAL Y DE LA COSTA</text>
        <text x="246" y="304" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-ui)" font-size="10" pointer-events="none">Casa Syrak · Sierpe (Arte, Juegos y Puertos a Queer)</text>

        <!-- Picos montañosos decorativos -->
        <path d="M180 155 L190 142 L200 155 M245 162 L255 148 L265 162 M340 156 L350 143 L360 156" fill="none" stroke="var(--ink-muted)" stroke-width="1.1" opacity="0.6" pointer-events="none" />

        <!-- Rosa de los vientos -->
        <g transform="translate(502, 58)" stroke="var(--accent)" fill="none" stroke-width="1.2">
          <circle cx="0" cy="0" r="18" opacity="0.5" />
          <path d="M0 -22 L4 -4 L22 0 L4 4 L0 22 L-4 4 L-22 0 L-4 -4 Z" fill="var(--accent-soft)" />
          <text x="0" y="-26" text-anchor="middle" fill="var(--accent)" font-size="9" stroke="none" font-family="var(--font-display)">N</text>
        </g>
      </svg>
    `,
    'aurum-4-dynasties': () => `
      <svg viewBox="0 0 560 400" role="img" aria-label="Mapa cartográfico de las Cuatro Dinastías de Aurum Cruor">
        <defs>
          <linearGradient id="shadowBelt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2c3e5e" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#2c3e5e" stop-opacity="0.16" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="560" height="400" fill="var(--bg-inset)" rx="4" />

        <text x="275" y="25" text-anchor="middle" fill="var(--ink-muted)" font-size="10" font-family="var(--font-ui)" letter-spacing="2">ISLAS FLOTANTES DE CELESTIS · CATARATAS DE DESHIELO</text>
        <text x="275" y="382" text-anchor="middle" fill="var(--ink-muted)" font-size="10" font-family="var(--font-ui)" letter-spacing="2">FRENTE SUR · IMPERIO DE NAMTAR (CASA VARGAZ Y CLAN BRASA)</text>

        <!-- DINASTÍA I: SETH-UMBRA (EL MAR DE SOMBRA) -->
        <path id="map-seth" class="map-region" data-kingdom="seth"
          d="M 48 42 L 512 42 L 498 118 L 62 118 Z"
          fill="url(#shadowBelt)" stroke="var(--rule-strong)" stroke-width="1.5" />
        <text x="280" y="76" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-display)" font-size="13" font-weight="700" pointer-events="none">EL MAR DE SOMBRA (PENUMBRA PERPETUA)</text>
        <text x="280" y="95" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-ui)" font-size="10" pointer-events="none">Dinastía Seth-Umbra · Alacrán de Umbría y Loto de Sombra</text>

        <!-- DINASTÍA III: NEBET-ÁMBAR (OESTE PALMERALES) -->
        <path id="map-nebet" class="map-region" data-kingdom="nebet"
          d="M 62 118 L 222 118 L 210 264 L 46 264 Z"
          fill="#dfa844" fill-opacity="0.22" stroke="var(--rule-strong)" stroke-width="1.5" />
        <text x="134" y="186" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-display)" font-size="12" font-weight="700" pointer-events="none">PALMERALES DE ÁMBAR</text>
        <text x="134" y="204" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-ui)" font-size="9.5" pointer-events="none">Dinastía Nebet-Ámbar</text>
        <text x="134" y="220" text-anchor="middle" fill="var(--ink-muted)" font-family="var(--font-ui)" font-size="9" pointer-events="none">Escarabajo Orfebre</text>

        <!-- DINASTÍA II: KHEM-AUR (VALLE CENTRAL DE LAS CATARATAS) -->
        <path id="map-khem" class="map-region" data-kingdom="khem"
          d="M 222 118 L 498 118 L 510 264 L 210 264 Z"
          fill="#3f7bb8" fill-opacity="0.22" stroke="var(--rule-strong)" stroke-width="1.5" />
        <text x="360" y="184" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-display)" font-size="13" font-weight="700" pointer-events="none">VALLE DE LAS CATARATAS (SAHU-KHEM)</text>
        <text x="360" y="203" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-ui)" font-size="10" pointer-events="none">Dinastía Khem-Aur · Trono del Crisol (Varano Real)</text>

        <!-- DINASTÍA IV: RA-SEFIR (DUNAS ROJAS Y COSTA SUR) -->
        <path id="map-ra" class="map-region" data-kingdom="ra"
          d="M 46 264 L 510 264 L 492 352 L 66 352 Z"
          fill="#c25938" fill-opacity="0.24" stroke="var(--rule-strong)" stroke-width="1.5" />
        <text x="278" y="304" text-anchor="middle" fill="var(--ink-primary)" font-family="var(--font-display)" font-size="13" font-weight="700" pointer-events="none">DUNAS ROJAS Y FRONTERA MERIDIONAL</text>
        <text x="278" y="322" text-anchor="middle" fill="var(--ink-secondary)" font-family="var(--font-ui)" font-size="10" pointer-events="none">Dinastía Ra-Sefir · Áspid de Ámbar (Termia Solar)</text>

        <!-- Ríos de deshielo descendiendo desde Celestis -->
        <path d="M270 42 C275 110, 315 150, 300 264 M395 42 C390 105, 420 165, 398 264" fill="none" stroke="#5fa8d3" stroke-width="2.2" stroke-dasharray="4 3" opacity="0.8" pointer-events="none" />
        <text x="454" y="140" text-anchor="middle" fill="var(--ink-primary)" font-size="9" font-weight="600" font-family="var(--font-ui)" pointer-events="none">Ruta a Kaelum ↗</text>
      </svg>
    `
  };

  // ========================================================================
  // 6. SIMULADORES INTERACTIVOS POR TOMO (EXTENSIBLE)
  // ========================================================================
  const SIMULATOR_RENDERERS = {
    'namtar-shift': (v) => `
      <div class="interactive-panel">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Simulador de Cambio de Forma y Purga Energética</h3>
            <p class="panel-sub">Comprueba la regla del piso mínimo (≥ 1.90 m), el influjo lunar forzado y el riesgo de infiltración al encogerte.</p>
          </div>
          <label style="display:inline-flex;align-items:center;gap:0.45rem;font-family:var(--font-ui);font-size:0.78rem;cursor:pointer;">
            <input id="simMoonToggle" type="checkbox" style="accent-color:var(--accent);" />
            <span>Lunas Plasmatoris y Hevelis alzadas</span>
          </label>
        </div>
        <div class="panel-body sim-grid">
          <div style="display:flex;flex-direction:column;gap:0.85rem;">
            <div class="tab-row" id="simFormBtns"></div>
            <div style="display:flex;align-items:center;gap:0.65rem;font-family:var(--font-ui);font-size:0.78rem;">
              <span style="color:var(--ink-muted);">Don del Namtariano:</span>
              <select id="simDonSelect" style="flex:1;padding:0.4rem 0.6rem;border-radius:3px;border:1px solid var(--rule-strong);background:var(--bg-folio);font-size:0.78rem;">
                <option value="Corrosión">Corrosión (gas / líquido / sólido)</option>
                <option value="Endurecimiento">Endurecimiento (corporal / objetos)</option>
                <option value="Dilatación">Dilatación Temporal</option>
              </select>
            </div>
            <div id="simFormReadout" class="sim-readout"></div>
            <div id="simMoonAlert" class="alert-strip is-hidden"></div>
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;">
              <button id="simRevertBtn" type="button" class="ui-btn is-accent">Volver a 1.90 m (Activar Purga)</button>
              <span id="simPurgeLog" style="font-family:var(--font-ui);font-size:0.76rem;color:var(--accent);"></span>
            </div>
          </div>
          <div class="scale-stage">
            <div id="simPurgeWave" class="purge-wave"></div>
            <div class="scale-bar ref"><span>1.75 m</span><span style="margin-top:auto;padding-bottom:6px;font-size:0.62rem;">Humano</span></div>
            <div id="simActiveBar" class="scale-bar active" style="height:63%;"><span id="simHeightLabel">1.90 m</span><span style="margin-top:auto;padding-bottom:6px;font-size:0.62rem;">Namtar</span></div>
          </div>
        </div>
      </div>
    `,
    'aurum-gold-noctis': () => `
      <div class="interactive-panel">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Simulador de Tatuaje de Oro Vivo y Avatar Noctis</h3>
            <p class="panel-sub">Ajusta el Grado de Eclipsado y el ciclo Día/Noche para ver la densidad del oro y el despertar del Noctis faraónico.</p>
          </div>
          <label style="display:inline-flex;align-items:center;gap:0.45rem;font-family:var(--font-ui);font-size:0.78rem;cursor:pointer;">
            <input id="simNightToggle" type="checkbox" checked style="accent-color:var(--accent);" />
            <span>Noche Lunar (Plasmatoris / Hevelis)</span>
          </label>
        </div>
        <div class="panel-body sim-grid">
          <div style="display:flex;flex-direction:column;gap:0.9rem;">
            <div>
              <div style="display:flex;justify-content:space-between;font-family:var(--font-ui);font-size:0.78rem;margin-bottom:0.35rem;">
                <span>Senda Prima del Eclipsado</span>
                <strong id="aurRankLabel" style="color:var(--accent);">Grado 3 · Meridies</strong>
              </div>
              <input id="aurRankSlider" class="range-control" type="range" min="1" max="6" step="1" value="3" />
            </div>
            <div id="aurSimReadout" class="sim-readout"></div>
          </div>
          <div class="scale-stage" style="align-items:center;flex-direction:column;gap:0.45rem;padding:0.85rem;">
            <svg id="aurNoctisSvg" viewBox="0 0 220 130" style="width:100%;max-height:132px;">
              <circle cx="110" cy="65" r="46" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3" opacity="0.55" />
              <g id="aurNoctisWings" stroke="var(--accent)" fill="var(--accent-soft)" stroke-width="1.6">
                <path d="M110 56 C84 26, 36 22, 16 42 C42 48, 68 58, 92 70 Z" />
                <path d="M110 56 C136 26, 184 22, 204 42 C178 48, 152 58, 128 70 Z" />
                <circle cx="110" cy="48" r="11" />
                <path d="M104 48 L110 38 L116 48 L110 55 Z" fill="var(--accent)" />
              </g>
              <g id="aurWarriorSilhouette" fill="var(--ink-primary)">
                <circle cx="110" cy="78" r="7" />
                <path d="M98 116 L102 88 H118 L122 116 Z" opacity="0.88" />
                <path id="aurGoldLines" d="M102 92 L95 106 M118 92 L126 106 M106 90 V112 M114 90 V112" stroke="var(--accent)" stroke-width="2" />
              </g>
            </svg>
            <div id="aurNoctisBadge" style="font-family:var(--font-ui);font-size:0.72rem;color:var(--accent);font-weight:600;text-align:center;"></div>
          </div>
        </div>
      </div>
    `
  };

  const WIDGET_RENDERERS = {
    'galapago-bubble': () => `
      <div class="interactive-panel">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Calculadora Inversa · Burbuja del Galápago de Sima</h3>
            <p class="panel-sub">Regla canónica: cuanto menor es el radio de la burbuja de dilatación, mayor es el tiempo de pausa sobre el entorno.</p>
          </div>
          <span id="bubbleReadout" style="font-family:var(--font-mono);font-size:0.78rem;color:var(--accent);font-weight:600;"></span>
        </div>
        <div class="panel-body sim-grid">
          <div style="display:flex;flex-direction:column;gap:0.7rem;">
            <div style="display:flex;justify-content:space-between;font-family:var(--font-ui);font-size:0.78rem;">
              <span>Radio de la burbuja</span>
              <strong id="bubbleRadiusVal">2.0 m</strong>
            </div>
            <input id="bubbleSlider" class="range-control" type="range" min="1.0" max="6.0" step="0.2" value="2.0" />
            <p id="bubbleNote" style="margin:0;font-size:0.9rem;color:var(--ink-secondary);"></p>
          </div>
          <div class="scale-stage" style="height:140px;align-items:center;">
            <svg viewBox="0 0 220 120" style="width:100%;height:120px;">
              <circle id="bubbleDome" cx="110" cy="60" r="42" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="4 3" />
              <ellipse cx="110" cy="64" rx="22" ry="13" fill="var(--bg-elevated)" stroke="var(--ink-primary)" stroke-width="1.5" />
              <circle cx="136" cy="64" r="5" fill="var(--ink-primary)" />
            </svg>
          </div>
        </div>
      </div>
    `,
    'aurum-ballast': () => `
      <div class="interactive-panel">
        <div class="panel-head">
          <div>
            <h3 class="panel-title">Balanza de Lastre en Vuelo (Don de Chazaquiel)</h3>
            <p class="panel-sub">Calcula el salto de peso en el instante exacto del impacto para armas de oro vivo y malla áurea.</p>
          </div>
          <span id="ballastImpactBadge" style="font-family:var(--font-mono);font-size:0.78rem;color:var(--accent);font-weight:600;"></span>
        </div>
        <div class="panel-body sim-grid">
          <div style="display:flex;flex-direction:column;gap:0.75rem;">
            <select id="ballastWeapon" style="padding:0.45rem 0.65rem;border-radius:3px;border:1px solid var(--rule-strong);background:var(--bg-folio);font-family:var(--font-ui);font-size:0.8rem;">
              <option value="1.4">Khopesh de Oro Vivo (base 1.4 kg)</option>
              <option value="0.9">Jabalina Áurea de Lastre (base 0.9 kg)</option>
              <option value="0.6">Disco Chakram Nebet-Ámbar (base 0.6 kg)</option>
              <option value="3.2">Escudo Laminar de Malla (base 3.2 kg)</option>
            </select>
            <div>
              <div style="display:flex;justify-content:space-between;font-family:var(--font-ui);font-size:0.78rem;margin-bottom:0.3rem;">
                <span>Multiplicador de Densidad</span>
                <strong id="ballastMultVal">12×</strong>
              </div>
              <input id="ballastSlider" class="range-control" type="range" min="2" max="25" step="1" value="12" />
            </div>
          </div>
          <div id="ballastReadout" class="sim-readout"></div>
        </div>
      </div>
    `
  };

  // ========================================================================
  // 7. RENDERIZADO COMPLETO DE UN TOMO EN EL LECTOR
  // ========================================================================
  function getChapterList(v) {
    return [
      { id: 'portada', num: '00', title: 'Portada y Prólogo' },
      { id: 'arquitectura', num: 'I.', title: 'Ecosistema y Arquitectura' },
      { id: 'dones', num: 'II.', title: 'Ley del Don Único' },
      { id: 'pueblo', num: 'III.', title: 'Estirpe Humanoide' },
      { id: 'politica', num: 'IV.', title: 'Cartografía y Casas' },
      { id: 'filogenia', num: 'V.', title: 'Origen desde Libitina' },
      { id: 'bestiario', num: 'VI.', title: 'Bestiario y Fichas de Rol' },
      { id: 'herbario', num: 'VII.', title: 'Flora y Cadena Trófica' },
      { id: 'galeria', num: 'VIII.', title: 'Galería y Taller Visual' }
    ];
  }

  function openTome(tomeId, chapterIdx = 0, pushHash = true, postCallback = null) {
    const v = window.CODEX_VOLUMES[tomeId];
    if (!v) return openLibrary();

    state.view = 'reader';
    state.tomeId = tomeId;
    state.activeChapterIdx = Math.max(0, Math.min(8, chapterIdx));
    state.bestiaryFilter = 'all';
    state.lightboxPlates = collectVolumePlates(v);

    document.documentElement.setAttribute('data-tome', v.id);
    elLibrary.classList.add('is-hidden');
    elReader.classList.remove('is-hidden');
    elBtnMode.classList.remove('is-hidden');
    elBtnMobileRail.classList.remove('is-hidden');
    elBtnMode.textContent = state.folioMode ? 'Crónica Continua' : 'Modo Folio';

    renderTopbarSwitcher();
    renderRail(v);
    renderTomeStage(v);
    bindTomeInteractions(v);
    applyFolioVisibility(v);

    if (postCallback) postCallback();
    if (pushHash) {
      const ch = getChapterList(v)[state.activeChapterIdx];
      history.replaceState(null, '', `#${v.id}/${ch.id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderRail(v) {
    $('railTomeNum').textContent = `${v.numeral} · ${v.status}`;
    $('railTomeTitle').textContent = v.title;
    $('railTomeSub').textContent = v.regionTag;

    const list = getChapterList(v);
    elRailNav.innerHTML = list
      .map(
        (c, i) => `
      <button type="button" class="rail-link ${i === state.activeChapterIdx ? 'is-active' : ''}" data-chapter-idx="${i}">
        <span class="rail-num">${c.num}</span>
        <span>${esc(c.title)}</span>
      </button>`
      )
      .join('');

    elRailNav.querySelectorAll('.rail-link').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleMobileRail(false);
        goToChapter(Number(btn.dataset.chapterIdx));
      });
    });
  }

  function renderTomeStage(v) {
    const chList = getChapterList(v);
    const plates = state.lightboxPlates;
    const mapHtml = MAP_RENDERERS[v.politics.mapType] ? MAP_RENDERERS[v.politics.mapType]() : '';
    const simHtml = SIMULATOR_RENDERERS[v.people.simulatorType] ? SIMULATOR_RENDERERS[v.people.simulatorType](v) : '';
    const widgetHtml = WIDGET_RENDERERS[v.bestiary.specialWidget] ? WIDGET_RENDERERS[v.bestiary.specialWidget]() : '';

    const navBar = (pos) => `
      <div class="folio-nav-bar no-print ${pos === 'bottom' ? 'is-bottom' : ''} ${state.folioMode ? '' : 'is-hidden'}" data-folio-bar="${pos}">
        <button type="button" class="ui-btn" data-step="-1">← Folio Anterior</button>
        <div class="folio-indicator" data-folio-indicator="${pos}"></div>
        <button type="button" class="ui-btn" data-step="1">Folio Siguiente →</button>
      </div>`;

    const folioHead = (idx, label) => `
      <div class="folio-running-head">
        <span>Códice de Nergel · ${esc(v.numeral)} — ${esc(v.shortTitle)}</span>
        <span>Folio ${idx + 1} de ${chList.length} · ${esc(label)}</span>
      </div>`;

    elStage.innerHTML = `
      ${navBar('top')}

      <!-- FOLIO 00: PORTADA Y PRÓLOGO -->
      <article class="codex-folio" data-folio-idx="0" id="sec-portada">
        ${folioHead(0, 'Portada')}
        <div class="tome-hero-plate" data-lb-src="${v.heroImage}">
          <img src="${v.heroImage}" alt="${esc(v.heroAlt)}" />
          <div class="tome-hero-overlay">
            <span class="tome-numeral">${esc(v.numeral)} · ${esc(v.regionTag)}</span>
            <h1 class="tome-hero-title">${esc(v.title)}</h1>
            <p class="tome-hero-sub">${esc(v.accentLabel)} · ${esc(v.status)}</p>
          </div>
        </div>

        <blockquote class="epigraph">
          <p>${esc(v.prologue.epigraph.quote)}</p>
          <footer>— ${esc(v.prologue.epigraph.source)}</footer>
        </blockquote>

        <div class="prose">
          <p class="drop-cap">${esc(v.prologue.paragraphs[0])}</p>
          ${v.prologue.paragraphs.slice(1).map((p) => `<p>${esc(p)}</p>`).join('')}
        </div>

        <div class="marginalia">
          <div class="marginalia-title">${esc(v.prologue.marginalia.title)}</div>
          <p>${esc(v.prologue.marginalia.body)}</p>
          ${
            v.prologue.marginalia.crossLink
              ? `<button type="button" class="cross-link-btn" data-cross-tome="${v.prologue.marginalia.crossLink.tome}" data-cross-ch="${v.prologue.marginalia.crossLink.chapter}">${esc(v.prologue.marginalia.crossLink.label)}</button>`
              : ''
          }
        </div>

        <div class="kpi-strip">
          ${v.kpis
            .map(
              (k) => `
            <div class="kpi-cell">
              <div class="kpi-label">${esc(k.label)}</div>
              <div class="kpi-val">${esc(k.value)}</div>
              <div class="kpi-note">${esc(k.note)}</div>
            </div>`
            )
            .join('')}
        </div>
      </article>

      <!-- FOLIO I: ECOSISTEMA, ARQUITECTURA Y ESTACIONES -->
      <article class="codex-folio" data-folio-idx="1" id="sec-arquitectura">
        ${folioHead(1, 'Ecosistema y Arquitectura')}
        <div class="folio-title-block">
          <div class="folio-chapter-tag">Capítulo I</div>
          <h2 class="folio-h2">Ecosistema, Arquitectura Viva y Estaciones</h2>
        </div>
        <blockquote class="epigraph">
          <p>${esc(v.architecture.epigraph.quote)}</p>
          <footer>— ${esc(v.architecture.epigraph.source)}</footer>
        </blockquote>
        ${renderPlateFigure(v.architecture.plate)}
        <div class="grid-3">
          ${v.architecture.pillars
            .map(
              (p) => `
            <div class="lore-card">
              <div class="lore-card-kicker">${esc(p.kicker)}</div>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.body)}</p>
            </div>`
            )
            .join('')}
        </div>
        <div class="interactive-panel">
          <div class="panel-head">
            <div>
              <h3 class="panel-title">${esc(v.architecture.seasonsTitle)}</h3>
              <p class="panel-sub">${esc(v.architecture.seasonsSub)}</p>
            </div>
            <div class="tab-row" id="seasonTabRow"></div>
          </div>
          <div class="panel-body grid-3" id="seasonGrid" style="margin:0;"></div>
        </div>
      </article>

      <!-- FOLIO II: LA LEY DEL DON ÚNICO -->
      <article class="codex-folio" data-folio-idx="2" id="sec-dones">
        ${folioHead(2, 'Ley del Don Único')}
        <div class="folio-title-block">
          <div class="folio-chapter-tag">Capítulo II</div>
          <h2 class="folio-h2">La Ley del Don Único: Guerra y Oficios</h2>
        </div>
        <blockquote class="epigraph">
          <p>${esc(v.dons.epigraph.quote)}</p>
          <footer>— ${esc(v.dons.epigraph.source)}</footer>
        </blockquote>
        <div class="prose"><p class="drop-cap">${esc(v.dons.intro)}</p></div>
        <div class="interactive-panel">
          <div class="panel-head">
            <div>
              <h3 class="panel-title">Ramas y Variantes de Poder</h3>
              <p class="panel-sub">Regla estricta: un solo Don por individuo y linaje.</p>
            </div>
            <div class="tab-row" id="donTabRow"></div>
          </div>
          <div class="panel-body" id="donDetailBox"></div>
        </div>
      </article>

      <!-- FOLIO III: ESTIRPE HUMANOIDE Y SIMULADOR -->
      <article class="codex-folio" data-folio-idx="3" id="sec-pueblo">
        ${folioHead(3, 'Estirpe Humanoide')}
        <div class="folio-title-block">
          <div class="folio-chapter-tag">Capítulo III</div>
          <h2 class="folio-h2">${esc(v.people.title)}</h2>
        </div>
        <blockquote class="epigraph">
          <p>${esc(v.people.epigraph.quote)}</p>
          <footer>— ${esc(v.people.epigraph.source)}</footer>
        </blockquote>
        <div class="prose"><p class="drop-cap">${esc(v.people.intro)}</p></div>
        ${renderPlateFigure(v.people.plate)}
        <div class="grid-2">
          ${v.people.rules
            .map(
              (r) => `
            <div class="lore-card">
              <div class="lore-card-kicker">Regla de Lore y Mesa</div>
              <h3>${esc(r.title)}</h3>
              <p>${esc(r.body)}</p>
            </div>`
            )
            .join('')}
        </div>
        ${simHtml}
      </article>

      <!-- FOLIO IV: CARTOGRAFÍA Y CASAS REALES / DINASTÍAS -->
      <article class="codex-folio" data-folio-idx="4" id="sec-politica">
        ${folioHead(4, 'Cartografía y Heráldica')}
        <div class="folio-title-block">
          <div class="folio-chapter-tag">Capítulo IV</div>
          <h2 class="folio-h2">${esc(v.politics.title)}</h2>
        </div>
        <blockquote class="epigraph">
          <p>${esc(v.politics.epigraph.quote)}</p>
          <footer>— ${esc(v.politics.epigraph.source)}</footer>
        </blockquote>
        <div class="prose"><p class="drop-cap">${esc(v.politics.intro)}</p></div>
        ${v.politics.plate ? renderPlateFigure(v.politics.plate) : ''}

        <div class="interactive-panel">
          <div class="panel-head">
            <div>
              <h3 class="panel-title">Cartografía Geopolítica Interactiva</h3>
              <p class="panel-sub">Haz clic sobre cualquier territorio del mapa para inspeccionar su bioma, rol estratégico y Casa regente.</p>
            </div>
          </div>
          <div class="panel-body map-layout">
            <div class="map-canvas">${mapHtml}</div>
            <div id="mapDossierBox" class="map-dossier"></div>
          </div>
        </div>

        <div class="houses-selector" id="housesSelector"></div>
        <div class="house-dossier-box" id="houseDossierBox"></div>

        <div class="marginalia">
          <div class="marginalia-title">Clanes Menores, Tribus y Gremios Vasallos</div>
          <p>${esc(v.politics.vassalsNote)}</p>
        </div>
      </article>

      <!-- FOLIO V: FILOGENIA DESDE LIBITINA -->
      <article class="codex-folio" data-folio-idx="5" id="sec-filogenia">
        ${folioHead(5, 'Origen Evolutivo')}
        <div class="folio-title-block">
          <div class="folio-chapter-tag">Capítulo V</div>
          <h2 class="folio-h2">${esc(v.phylogeny.title)}</h2>
        </div>
        <blockquote class="epigraph">
          <p>${esc(v.phylogeny.epigraph.quote)}</p>
          <footer>— ${esc(v.phylogeny.epigraph.source)}</footer>
        </blockquote>
        <div class="prose"><p class="drop-cap">${esc(v.phylogeny.intro)}</p></div>
        <div class="clado-grid">
          ${v.phylogeny.branches
            .map(
              (b) => `
            <div class="lore-card">
              <div class="lore-card-kicker">${esc(b.kicker)}</div>
              <h3>${esc(b.title)}</h3>
              <p style="margin-bottom:0.65rem;">${esc(b.desc)}</p>
              <ul style="margin:0;padding-left:1.1rem;font-family:var(--font-ui);font-size:0.78rem;color:var(--ink-primary);display:flex;flex-direction:column;gap:0.35rem;">
                ${b.children.map((ch) => `<li>${esc(ch)}</li>`).join('')}
              </ul>
            </div>`
            )
            .join('')}
        </div>
      </article>

      <!-- FOLIO VI: BESTIARIO DUAL (NATURALISTA + MESA D&D) -->
      <article class="codex-folio" data-folio-idx="6" id="sec-bestiario">
        ${folioHead(6, 'Bestiario Ilustrado')}
        <div class="folio-title-block">
          <div class="folio-chapter-tag">Capítulo VI</div>
          <h2 class="folio-h2">${esc(v.bestiary.title)}</h2>
        </div>
        <blockquote class="epigraph">
          <p>${esc(v.bestiary.epigraph.quote)}</p>
          <footer>— ${esc(v.bestiary.epigraph.source)}</footer>
        </blockquote>
        <div class="prose"><p>${esc(v.bestiary.intro)}</p></div>

        <div class="bestiary-toolbar no-print">
          <div class="tab-row" id="beastFilterRow">
            <button type="button" class="tab-btn is-active" data-bfilter="all">Todas</button>
            <button type="button" class="tab-btn" data-bfilter="nomtilus">Subespecies Nomtilus</button>
            <button type="button" class="tab-btn" data-bfilter="menor">Fauna Menor y Doméstica</button>
          </div>
          <div class="tome-switcher" id="beastModeSwitch">
            <button type="button" class="tome-pill ${state.bestiaryView === 'lore' ? 'is-active' : ''}" data-bmode="lore">Crónica Naturalista</button>
            <button type="button" class="tome-pill ${state.bestiaryView === 'rpg' ? 'is-active' : ''}" data-bmode="rpg">Ficha de Mesa (Rol)</button>
          </div>
        </div>

        <div class="beast-grid" id="beastGrid"></div>
        ${widgetHtml}
      </article>

      <!-- FOLIO VII: FLORA, MICOLOGÍA Y CADENA TRÓFICA -->
      <article class="codex-folio" data-folio-idx="7" id="sec-herbario">
        ${folioHead(7, 'Herbario y Ecología')}
        <div class="folio-title-block">
          <div class="folio-chapter-tag">Capítulo VII</div>
          <h2 class="folio-h2">${esc(v.flora.title)}</h2>
        </div>
        <blockquote class="epigraph">
          <p>${esc(v.flora.epigraph.quote)}</p>
          <footer>— ${esc(v.flora.epigraph.source)}</footer>
        </blockquote>
        ${renderPlateFigure(v.flora.plate)}
        <div class="flora-grid">
          ${v.flora.species
            .map(
              (f) => `
            <div class="lore-card">
              <div class="lore-card-kicker">${esc(f.tag)}</div>
              <h3>${esc(f.name)}</h3>
              <p>${esc(f.desc)}</p>
            </div>`
            )
            .join('')}
        </div>
        <div style="margin-top:1.75rem;">
          <div class="folio-chapter-tag" style="margin-bottom:0.35rem;">Equilibrio Ecológico</div>
          <h3 style="font-family:var(--font-display);font-size:1.25rem;margin:0 0 0.5rem;">Cadena Trófica Regional</h3>
          <div style="overflow-x:auto;">
            <table class="trophic-table">
              <thead>
                <tr><th>Nivel Trófico</th><th>Especies Principales</th><th>Flujo Ecológico y Económico</th></tr>
              </thead>
              <tbody>
                ${v.flora.trophic
                  .map(
                    (row) => `
                  <tr>
                    <td>${esc(row.level)}</td>
                    <td>${esc(row.species)}</td>
                    <td>${esc(row.flow)}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </article>

      <!-- FOLIO VIII: GALERÍA DE LÁMINAS Y TALLER KLING AI -->
      <article class="codex-folio" data-folio-idx="8" id="sec-galeria">
        ${folioHead(8, 'Galería y Taller Visual')}
        <div class="folio-title-block">
          <div class="folio-chapter-tag">Capítulo VIII</div>
          <h2 class="folio-h2">${esc(v.studio.title)}</h2>
        </div>
        <div class="prose"><p>${esc(v.studio.intro)}</p></div>
        <div class="gallery-grid">
          ${plates
            .map(
              (p) => `
            <div class="gallery-tile" data-lb-src="${p.src}">
              <img src="${p.src}" alt="${esc(p.title)}" loading="lazy" />
              <div class="gallery-tile-cap">
                <strong>${esc(p.code)} · ${esc(p.title)}</strong>
                <span>Haz clic para ampliar en el visor de museo</span>
              </div>
            </div>`
            )
            .join('')}
        </div>
        ${
          v.studio.prompts && v.studio.prompts.length
            ? `
          <div style="margin-top:2rem;">
            <div class="folio-chapter-tag" style="margin-bottom:0.35rem;">Producción Adicional · Kling AI (kling-image-v4_0)</div>
            <h3 style="font-family:var(--font-display);font-size:1.22rem;margin:0 0 0.85rem;">Prompts de Expansión Listos para Copiar</h3>
            ${v.studio.prompts
              .map(
                (pr, idx) => `
              <div class="prompt-card">
                <div class="prompt-head">
                  <strong style="font-family:var(--font-display);font-size:0.9rem;">${esc(pr.title)}</strong>
                  <button type="button" class="ui-btn" data-copy-prompt="${idx}">Copiar prompt</button>
                </div>
                <p class="prompt-code">${esc(pr.prompt)}</p>
              </div>`
              )
              .join('')}
          </div>`
            : ''
        }
      </article>

      ${navBar('bottom')}
    `;
  }

  // ========================================================================
  // 8. INTERACCIONES INTERNAS DEL TOMO
  // ========================================================================
  function selectSeason(v, seasonId) {
    const row = $('seasonTabRow');
    const grid = $('seasonGrid');
    if (!row || !grid) return;
    row.innerHTML = v.architecture.seasons
      .map(
        (s) =>
          `<button type="button" class="tab-btn ${s.id === seasonId ? 'is-active' : ''}" data-sid="${s.id}">${esc(s.label)}</button>`
      )
      .join('');
    row.querySelectorAll('button').forEach((b) =>
      b.addEventListener('click', () => selectSeason(v, b.dataset.sid))
    );
    const s = v.architecture.seasons.find((x) => x.id === seasonId) || v.architecture.seasons[0];
    grid.innerHTML = `
      <div class="lore-card"><div class="lore-card-kicker" style="color:${s.color}">Cielo y Atmósfera</div><p>${esc(s.sky)}</p></div>
      <div class="lore-card"><div class="lore-card-kicker" style="color:${s.color}">Fauna y Flora</div><p>${esc(s.fauna)}</p></div>
      <div class="lore-card"><div class="lore-card-kicker" style="color:${s.color}">Impacto Cultural y Bélico</div><p>${esc(s.culture)}</p></div>
    `;
  }

  function selectDonTab(v, key) {
    const row = $('donTabRow');
    const box = $('donDetailBox');
    if (!row || !box) return;
    row.innerHTML = v.dons.branches
      .map(
        (d) =>
          `<button type="button" class="tab-btn ${d.key === key ? 'is-active' : ''}" data-dkey="${d.key}">${esc(d.title)}</button>`
      )
      .join('');
    row.querySelectorAll('button').forEach((b) =>
      b.addEventListener('click', () => selectDonTab(v, b.dataset.dkey))
    );
    const d = v.dons.branches.find((x) => x.key === key) || v.dons.branches[0];
    box.innerHTML = `
      <div style="padding-bottom:0.85rem;margin-bottom:1rem;border-bottom:1px solid var(--rule-subtle);display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;">
        <div>
          <h3 style="font-family:var(--font-display);font-size:1.25rem;margin:0;">${esc(d.title)}</h3>
          <div style="font-family:var(--font-ui);font-size:0.78rem;color:var(--ink-muted);margin-top:0.15rem;">
            <strong style="color:var(--ink-primary);">${esc(d.star)}</strong> · <em>${esc(d.motto)}</em>
          </div>
        </div>
      </div>
      <div class="grid-2" style="margin:0;">
        <div style="display:flex;flex-direction:column;gap:0.7rem;">
          <div class="lore-card-kicker">Variantes de Combate</div>
          ${d.combat
            .map(
              (c) => `
            <div class="lore-card" style="background:var(--bg-folio);">
              <h3 style="font-size:0.96rem;">${esc(c.name)}</h3>
              <p>${esc(c.desc)}</p>
            </div>`
            )
            .join('')}
        </div>
        <div style="display:flex;flex-direction:column;gap:0.7rem;">
          <div class="lore-card-kicker" style="color:var(--ink-muted);">Variantes de Oficio Civil (Economía)</div>
          ${d.craft
            .map(
              (item) => `
            <div class="lore-card" style="background:var(--bg-folio);">
              <p>${esc(item)}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function selectKingdom(v, kKey) {
    const k = v.politics.kingdoms[kKey];
    if (!k) return;
    elStage.querySelectorAll('.map-region').forEach((path) => {
      const active = path.dataset.kingdom === kKey;
      path.setAttribute('stroke', active ? 'var(--accent)' : 'var(--rule-strong)');
      path.setAttribute('stroke-width', active ? '2.8' : '1.4');
      path.setAttribute('fill-opacity', active ? '0.42' : '0.20');
    });
    const box = $('mapDossierBox');
    if (box) {
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <span class="lore-card-kicker">${esc(k.num)}</span>
          <span class="tome-stat-tag">${esc(k.emblem)}</span>
        </div>
        <h3 style="font-family:var(--font-display);font-size:1.22rem;margin:0;">${esc(k.title)}</h3>
        <div style="font-family:var(--font-ui);font-size:0.78rem;color:var(--ink-secondary);">
          Regencia: <strong style="color:var(--ink-primary);">${esc(k.houseName)}</strong> · Don: <strong style="color:var(--accent);">${esc(k.don)}</strong>
        </div>
        <div style="padding-top:0.65rem;border-top:1px solid var(--rule-subtle);font-size:0.94rem;color:var(--ink-secondary);display:flex;flex-direction:column;gap:0.5rem;">
          <p style="margin:0;"><strong style="color:var(--ink-primary);">Bioma:</strong> ${esc(k.biome)}</p>
          <p style="margin:0;"><strong style="color:var(--ink-primary);">Rol estratégico:</strong> ${esc(k.strategic)}</p>
        </div>
      `;
    }
    selectHouse(v, k.houseId);
  }

  function selectHouse(v, houseId) {
    const sel = $('housesSelector');
    const box = $('houseDossierBox');
    if (!sel || !box) return;
    sel.innerHTML = v.politics.houses
      .map(
        (h) => `
      <button type="button" class="house-btn ${h.id === houseId ? 'is-active' : ''}" data-hid="${h.id}">
        <div class="house-crest-wrap"><svg viewBox="0 0 48 48">${h.crest}</svg></div>
        <div class="house-btn-name">${esc(h.name)}</div>
        <div class="house-btn-sub">${esc(h.tag)}</div>
      </button>`
      )
      .join('');
    sel.querySelectorAll('button').forEach((b) =>
      b.addEventListener('click', () => selectHouse(v, b.dataset.hid))
    );
    const h = v.politics.houses.find((x) => x.id === houseId) || v.politics.houses[0];
    box.innerHTML = `
      <div class="house-seal-card">
        <svg viewBox="0 0 48 48">${h.crest}</svg>
        <div style="font-family:var(--font-display);font-size:1.05rem;font-weight:700;margin-top:0.5rem;">${esc(h.name)}</div>
        <div style="font-family:var(--font-ui);font-size:0.72rem;color:var(--ink-muted);margin-top:0.15rem;">${esc(h.kingdom)}</div>
        <div class="tome-stat-tag" style="margin-top:0.6rem;color:var(--accent);border-color:var(--accent-mid);">${esc(h.don)}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.85rem;">
        <div>
          <div class="lore-card-kicker">Emblema Animal: ${esc(h.animal)}</div>
          <p style="margin:0.3rem 0 0;color:var(--ink-secondary);">${esc(h.role)}</p>
        </div>
        <div class="grid-2" style="margin:0;">
          <div class="lore-card" style="background:var(--bg-folio);">
            <div class="lore-card-kicker">Indumentaria y Armadura</div>
            <p>${esc(h.armor)}</p>
          </div>
          <div class="lore-card" style="background:var(--bg-folio);">
            <div class="lore-card-kicker">Diplomacia y Poder</div>
            <p>${esc(h.politics)}</p>
          </div>
        </div>
      </div>
    `;
  }

  function renderBestiary(v) {
    const grid = $('beastGrid');
    if (!grid) return;
    const list =
      state.bestiaryFilter === 'all'
        ? v.bestiary.creatures
        : v.bestiary.creatures.filter((c) => c.cat === state.bestiaryFilter);

    grid.innerHTML = list
      .map((c) => {
        const bodyContent =
          state.bestiaryView === 'lore'
            ? `
          <p class="beast-desc">${esc(c.body)}</p>
          ${
            c.crossLink
              ? `<button type="button" class="cross-link-btn" data-cross-tome="${c.crossLink.tome}" data-cross-ch="${c.crossLink.chapter}">${esc(c.crossLink.label)}</button>`
              : ''
          }
          <div class="beast-meta-footer"><strong>Dieta y cadena:</strong> ${esc(c.diet)}</div>`
            : `
          <div class="statblock">
            <div class="stat-row"><span class="stat-k">Rango Mesa</span><span class="stat-v">${esc(c.rpg.rank)}</span></div>
            <div class="stat-row"><span class="stat-k">Hábitat</span><span class="stat-v">${esc(c.rpg.habitat)}</span></div>
            <div class="stat-row"><span class="stat-k">Habilidad</span><span class="stat-v">${esc(c.rpg.ability)}</span></div>
            <div class="stat-row"><span class="stat-k">Debilidad</span><span class="stat-v">${esc(c.rpg.weakness)}</span></div>
            <div class="stat-row"><span class="stat-k">Botín / Uso</span><span class="stat-v">${esc(c.rpg.loot)}</span></div>
            <div class="stat-row"><span class="stat-k">Semilla Rol</span><span class="stat-v"><em>${esc(c.rpg.hook)}</em></span></div>
          </div>`;

        return `
        <article class="beast-card">
          <div class="beast-plate" data-lb-src="${c.img}">
            <img src="${c.img}" alt="${esc(c.name)}" loading="lazy" />
            <span class="beast-don-tag">${esc(c.don)}</span>
          </div>
          <div class="beast-body">
            <div class="beast-head">
              <div>
                <h3 class="beast-name">${esc(c.name)}</h3>
                <div class="beast-latin">${esc(c.latin)} · ${esc(c.scale)}</div>
              </div>
              <span class="beast-danger">${esc(c.danger)}</span>
            </div>
            ${bodyContent}
          </div>
        </article>`;
      })
      .join('');

    bindPlateClicks(grid);
    bindCrossLinks(grid);
  }

  // Enlace de simuladores específicos
  function initSimulators(v) {
    if (v.people.simulatorType === 'namtar-shift') {
      let currentForm = 'human';
      const moonCheck = $('simMoonToggle');
      const donSel = $('simDonSelect');
      const revertBtn = $('simRevertBtn');
      const renderShift = () => {
        const moon = moonCheck.checked;
        if (moon && currentForm === 'human') currentForm = 'combat';
        const btnWrap = $('simFormBtns');
        btnWrap.innerHTML = v.people.forms
          .map((f) => {
            const disabled = moon && f.id === 'human';
            return `<button type="button" class="tab-btn ${f.id === currentForm ? 'is-active' : ''}" ${disabled ? 'disabled' : ''} data-fid="${f.id}">${esc(f.label)}</button>`;
          })
          .join('');
        btnWrap.querySelectorAll('button').forEach((b) =>
          b.addEventListener('click', () => {
            currentForm = b.dataset.fid;
            $('simPurgeLog').textContent = '';
            renderShift();
          })
        );
        const f = v.people.forms.find((x) => x.id === currentForm);
        $('simActiveBar').style.height = f.pct + '%';
        $('simHeightLabel').textContent = f.height;
        $('simFormReadout').innerHTML = `<strong>${esc(f.label)} (${esc(f.height)})</strong><p style="margin:0.3rem 0 0;color:var(--ink-secondary);">${esc(f.desc)}</p>`;
        const alertBox = $('simMoonAlert');
        alertBox.classList.toggle('is-hidden', !moon);
        if (moon) {
          alertBox.textContent = 'Plasmatoris y Hevelis alzadas: la forma humanoide queda bloqueada por transformación lunar forzada.';
        }
        revertBtn.disabled = currentForm === 'human' || moon;
      };
      moonCheck.addEventListener('change', renderShift);
      revertBtn.addEventListener('click', () => {
        const msgs = {
          Corrosión: '¡Purga de Corrosión! Nube ácida involuntaria al volver a 1.90 m (peligro de delatar infiltración).',
          Endurecimiento: '¡Purga de Endurecimiento! Onda súbita petrifica el suelo y ropas cercanas.',
          Dilatación: '¡Purga de Dilatación! Pulso temporal detiene el polvo y aire de la sala por un instante.'
        };
        currentForm = 'human';
        const wave = $('simPurgeWave');
        wave.classList.remove('is-firing');
        void wave.offsetWidth;
        wave.classList.add('is-firing');
        $('simPurgeLog').textContent = msgs[donSel.value];
        renderShift();
      });
      renderShift();
    }

    if (v.people.simulatorType === 'aurum-gold-noctis') {
      const slider = $('aurRankSlider');
      const nightCheck = $('simNightToggle');
      const updateAur = () => {
        const g = Number(slider.value);
        const r = v.people.ranks.find((x) => x.grade === g) || v.people.ranks[0];
        const night = nightCheck.checked;
        const showNoctis = r.noctisVisible && night;
        $('aurRankLabel').textContent = r.name;
        $('aurSimReadout').innerHTML = `
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.6rem;">
            <span class="tome-stat-tag" style="color:var(--accent);border-color:var(--accent-mid);">${esc(r.mult)}</span>
            <span class="tome-stat-tag">Khopesh al impacto: ${esc(r.khopeshKg)}</span>
            <span class="tome-stat-tag">Tinta: Loto de Sombra</span>
          </div>
          <p style="margin:0 0 0.45rem;color:var(--ink-secondary);"><strong style="color:var(--ink-primary);">Tatuaje de Oro Vivo:</strong> ${esc(r.tattoo)}</p>
          <p style="margin:0;color:var(--ink-secondary);"><strong style="color:var(--ink-primary);">Avatar Noctis:</strong> ${esc(r.noctis)}</p>
        `;
        $('aurNoctisWings').style.opacity = showNoctis ? '0.95' : r.noctisVisible ? '0.28' : '0.07';
        $('aurGoldLines').setAttribute('stroke-width', String(1.2 + g * 0.45));
        $('aurNoctisBadge').textContent = showNoctis
          ? `Avatar Noctis Faraónico Activo (${r.name})`
          : r.noctisVisible
          ? 'Ciclo Diurno · Recargando bajo Zohariel / Chazaquiel'
          : 'Sin Noctis materializado (se desbloquea en Grado 3 Meridies)';
      };
      slider.addEventListener('input', updateAur);
      nightCheck.addEventListener('change', updateAur);
      updateAur();
    }

    if (v.bestiary.specialWidget === 'galapago-bubble') {
      const s = $('bubbleSlider');
      const update = () => {
        const r = parseFloat(s.value);
        const secs = Math.round(45 / ((r * r) / 1.45 + 0.31));
        $('bubbleRadiusVal').textContent = r.toFixed(1) + ' m';
        $('bubbleReadout').textContent = `Radio ${r.toFixed(1)} m · Pausa ~${secs} s`;
        $('bubbleDome').setAttribute('r', String(Math.round(18 + r * 6.8)));
        $('bubbleNote').textContent =
          r <= 2.2
            ? 'Burbuja ceñida al caparazón: el aire parece congelarse y casi ningún golpe logra traspasar la pausa.'
            : r <= 4.0
            ? 'Burbuja táctica media: frena proyectiles y emboscadores lo suficiente para que el Galápago se retire.'
            : 'Burbuja amplia (como con escudos reliquia de Casa Mórval): cubre un grupo entero con ralentización breve.';
      };
      s.addEventListener('input', update);
      update();
    }

    if (v.bestiary.specialWidget === 'aurum-ballast') {
      const wep = $('ballastWeapon');
      const sl = $('ballastSlider');
      const update = () => {
        const base = parseFloat(wep.value);
        const mult = parseInt(sl.value, 10);
        const impact = (base * mult).toFixed(1);
        $('ballastMultVal').textContent = mult + '×';
        $('ballastImpactBadge').textContent = `${base.toFixed(1)} kg vuelo → ${impact} kg impacto`;
        $('ballastReadout').innerHTML = `
          <p style="margin:0 0 0.4rem;"><strong style="color:var(--ink-primary);">En trayectoria:</strong> el arma vuela o se blande con apenas <strong>${base.toFixed(1)} kg</strong>.</p>
          <p style="margin:0;color:var(--ink-secondary);"><strong style="color:var(--accent);">Al instante del golpe (${mult}×):</strong> descarga un impacto equivalente a <strong>${impact} kg</strong> concentrados —${
          Number(impact) >= 25
            ? 'capaz de quebrar escudos pesados o frenar una carga namtariana.'
            : 'ideal para desarmar guardias y perforar cota ligera a larga distancia.'
        }</p>
        `;
      };
      wep.addEventListener('change', update);
      sl.addEventListener('input', update);
      update();
    }
  }

  function bindPlateClicks(root) {
    root.querySelectorAll('[data-lb-src]').forEach((el) => {
      el.addEventListener('click', () => openLightboxBySrc(el.dataset.lbSrc));
    });
  }

  function bindCrossLinks(root) {
    root.querySelectorAll('[data-cross-tome]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tId = btn.dataset.crossTome;
        const chName = btn.dataset.crossCh;
        const targetVol = window.CODEX_VOLUMES[tId];
        if (!targetVol) return;
        const chIdx = Math.max(0, getChapterList(targetVol).findIndex((c) => c.id === chName));
        openTome(tId, chIdx);
      });
    });
  }

  function bindTomeInteractions(v) {
    selectSeason(v, v.architecture.seasons[0].id);
    selectDonTab(v, v.dons.branches[0].key);
    const firstKingdomKey = Object.keys(v.politics.kingdoms)[0];
    selectKingdom(v, firstKingdomKey);

    elStage.querySelectorAll('.map-region').forEach((p) => {
      p.addEventListener('click', () => selectKingdom(v, p.dataset.kingdom));
    });

    $('beastFilterRow').querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        state.bestiaryFilter = b.dataset.bfilter;
        $('beastFilterRow')
          .querySelectorAll('button')
          .forEach((x) => x.classList.toggle('is-active', x === b));
        renderBestiary(v);
      });
    });

    $('beastModeSwitch').querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        state.bestiaryView = b.dataset.bmode;
        $('beastModeSwitch')
          .querySelectorAll('button')
          .forEach((x) => x.classList.toggle('is-active', x === b));
        renderBestiary(v);
      });
    });

    renderBestiary(v);
    initSimulators(v);
    bindPlateClicks(elStage);
    bindCrossLinks(elStage);

    elStage.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => goToChapter(state.activeChapterIdx + Number(btn.dataset.step)));
    });

    elStage.querySelectorAll('[data-copy-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pr = v.studio.prompts[Number(btn.dataset.copyPrompt)];
        if (!pr) return;
        navigator.clipboard?.writeText(pr.prompt).then(() => {
          const old = btn.textContent;
          btn.textContent = '¡Copiado!';
          setTimeout(() => (btn.textContent = old), 1500);
        });
      });
    });
  }

  // ========================================================================
  // 9. MODO FOLIO (PASA-PÁGINAS) VS CRÓNICA CONTINUA
  // ========================================================================
  function applyFolioVisibility(v) {
    const folios = Array.from(elStage.querySelectorAll('.codex-folio'));
    const chList = getChapterList(v);
    folios.forEach((sec, idx) => {
      sec.classList.toggle('is-hidden', state.folioMode && idx !== state.activeChapterIdx);
    });

    elStage.querySelectorAll('[data-folio-bar]').forEach((bar) => {
      bar.classList.toggle('is-hidden', !state.folioMode);
      const prev = bar.querySelector('[data-step="-1"]');
      const next = bar.querySelector('[data-step="1"]');
      const ind = bar.querySelector('[data-folio-indicator]');
      prev.disabled = state.activeChapterIdx === 0;
      next.disabled = state.activeChapterIdx === folios.length - 1;
      const cur = chList[state.activeChapterIdx];
      ind.textContent = `${cur.num} ${cur.title} · Folio ${state.activeChapterIdx + 1} / ${folios.length}`;
    });

    elRailNav.querySelectorAll('.rail-link').forEach((link) => {
      link.classList.toggle('is-active', Number(link.dataset.chapterIdx) === state.activeChapterIdx);
    });

    if (state.folioMode) {
      $('readProgress').style.width = Math.round(((state.activeChapterIdx + 1) / folios.length) * 100) + '%';
    }
  }

  function goToChapter(idx) {
    const v = window.CODEX_VOLUMES[state.tomeId];
    if (!v) return;
    const chList = getChapterList(v);
    state.activeChapterIdx = Math.max(0, Math.min(chList.length - 1, idx));
    applyFolioVisibility(v);
    history.replaceState(null, '', `#${v.id}/${chList[state.activeChapterIdx].id}`);
    if (state.folioMode) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = elStage.querySelector(`[data-folio-idx="${state.activeChapterIdx}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function toggleFolioMode() {
    state.folioMode = !state.folioMode;
    elBtnMode.textContent = state.folioMode ? 'Crónica Continua' : 'Modo Folio';
    const v = window.CODEX_VOLUMES[state.tomeId];
    if (v) applyFolioVisibility(v);
  }

  // ========================================================================
  // 10. LIGHTBOX DE MUSEO Y BUSCADOR GLOBAL
  // ========================================================================
  const elLbModal = $('lightboxModal');
  function renderLightbox() {
    const p = state.lightboxPlates[state.lightboxIdx];
    if (!p) return;
    $('lbPlateMeta').textContent = `${p.code} — ${p.title} (${state.lightboxIdx + 1} / ${state.lightboxPlates.length})`;
    $('lbImage').src = p.src;
    $('lbImage').alt = p.title;
    $('lbCaption').textContent = p.caption;
  }

  function openLightboxBySrc(src) {
    const idx = state.lightboxPlates.findIndex((p) => p.src === src);
    state.lightboxIdx = idx >= 0 ? idx : 0;
    renderLightbox();
    elLbModal.classList.remove('is-hidden');
  }

  function closeLightbox() {
    elLbModal.classList.add('is-hidden');
  }

  function stepLightbox(delta) {
    const n = state.lightboxPlates.length;
    if (!n) return;
    state.lightboxIdx = (state.lightboxIdx + delta + n) % n;
    renderLightbox();
  }

  const elSearchModal = $('searchModal');
  const elSearchInput = $('globalSearchInput');
  const elSearchRes = $('globalSearchResults');

  function openSearch() {
    elSearchModal.classList.remove('is-hidden');
    elSearchInput.value = '';
    renderSearchResults('');
    setTimeout(() => elSearchInput.focus(), 30);
  }

  function closeSearch() {
    elSearchModal.classList.add('is-hidden');
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const hits = q
      ? state.searchIndex.filter((x) => x.title.toLowerCase().includes(q) || x.sub.toLowerCase().includes(q)).slice(0, 14)
      : state.searchIndex.slice(0, 10);

    if (!hits.length) {
      elSearchRes.innerHTML = `<div style="padding:1.25rem;text-align:center;font-family:var(--font-ui);font-size:0.84rem;color:var(--ink-muted);">Sin coincidencias en los tomos publicados para «${esc(query)}».</div>`;
      return;
    }

    elSearchRes.innerHTML = hits
      .map(
        (h, i) => `
      <button type="button" class="search-hit" data-hit-idx="${i}">
        <div>
          <div class="search-hit-title">${esc(h.title)}</div>
          <div class="search-hit-sub">${esc(h.sub)}</div>
        </div>
        <span class="search-hit-tome">${esc(h.tomeLabel)}</span>
      </button>`
      )
      .join('');

    elSearchRes.querySelectorAll('button').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const hit = hits[idx];
        closeSearch();
        openTome(hit.tomeId, hit.chapterIdx, true, hit.onJump);
      });
    });
  }

  // ========================================================================
  // 11. EVENTOS GLOBALES E INICIALIZACIÓN POR HASH
  // ========================================================================
  $('btnGoLibrary').addEventListener('click', () => openLibrary());
  $('railReturnBtn').addEventListener('click', () => openLibrary());
  elBtnMode.addEventListener('click', toggleFolioMode);
  elBtnTheme.addEventListener('click', toggleTheme);
  $('btnPrint').addEventListener('click', () => window.print());
  elBtnMobileRail.addEventListener('click', () => toggleMobileRail(!elRail.classList.contains('is-open')));
  elScrim.addEventListener('click', () => toggleMobileRail(false));

  $('btnOpenSearch').addEventListener('click', openSearch);
  $('btnCloseSearch').addEventListener('click', closeSearch);
  elSearchModal.addEventListener('click', (e) => {
    if (e.target === elSearchModal) closeSearch();
  });
  elSearchInput.addEventListener('input', () => renderSearchResults(elSearchInput.value));

  $('lbClose').addEventListener('click', closeLightbox);
  $('lbPrev').addEventListener('click', () => stepLightbox(-1));
  $('lbNext').addEventListener('click', () => stepLightbox(1));
  elLbModal.addEventListener('click', (e) => {
    if (e.target === elLbModal) closeLightbox();
  });

  window.addEventListener('keydown', (e) => {
    const typing = ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if (e.key === 'Escape') {
      closeLightbox();
      closeSearch();
      toggleMobileRail(false);
      return;
    }
    if (!typing && e.key === '/') {
      e.preventDefault();
      openSearch();
      return;
    }
    if (!elLbModal.classList.contains('is-hidden')) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
      return;
    }
    if (!typing && state.view === 'reader' && state.folioMode) {
      if (e.key === 'ArrowLeft') goToChapter(state.activeChapterIdx - 1);
      if (e.key === 'ArrowRight') goToChapter(state.activeChapterIdx + 1);
    }
  });

  window.addEventListener('scroll', () => {
    if (state.view !== 'reader' || state.folioMode) return;
    const d = document.documentElement;
    const pct = Math.min(100, Math.max(4, Math.round((d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight)) * 100)));
    $('readProgress').style.width = pct + '%';
  });

  function bootFromHash() {
    applySavedTheme();
    buildGlobalSearchIndex();
    const raw = (location.hash || '').replace(/^#/, '');
    if (raw && raw !== 'atril') {
      const [tomeId, chapId] = raw.split('/');
      if (window.CODEX_VOLUMES[tomeId]) {
        const chIdx = chapId ? Math.max(0, getChapterList(window.CODEX_VOLUMES[tomeId]).findIndex((c) => c.id === chapId)) : 0;
        openTome(tomeId, chIdx, false);
        return;
      }
    }
    openLibrary(false);
  }

  bootFromHash();
})();
