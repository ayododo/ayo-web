/* ==========================================================================
   AYO — Activity Board
   Builds the vertical tablist and renders the panel. Targets [data-actb].

   Two pieces of state: which tab is open, and — for Open Play only — whether
   the copy is written for a host or a participant. Switching tabs deliberately does
   NOT reset the role, so returning to Open Play shows what you last chose.

   Image paths are composed from data-actb-assets on the root rather than being
   hard-coded here, so the page and the standalone preview can each point at
   their own relative path (same approach as persona-hero).
   ========================================================================== */
(function () {

  var root = document.querySelector('[data-actb]');
  if (!root) return;

  var tabsEl = root.querySelector('[data-actb-tabs]');
  var panel = root.querySelector('[data-actb-panel]');
  if (!tabsEl || !panel) return;

  var ASSETS = root.dataset.actbAssets || 'assets/';

  /* The activity pages exist as -en / -id twins. index.html sets <html lang>
     from the saved language before this runs (and reloads on a switch). */
  var LANG = document.documentElement.lang === 'id' ? 'id' : 'en';
  function page(name) { return name + '-' + LANG + '.html'; }
  /* Both languages sit side by side in the data below. Figma: EN 29796:11264,
     ID 29835:22536 (Host in Indonesian: 26953:64366). */
  function t(en, id) { return LANG === 'id' ? id : en; }

  /* Feature-list icons live in assets/icons (Figma exports). Each entry is
     { icon, w, h } — the glyph's own size, centred in a 48px tile, so it must
     not be stretched to the tile.

     Imagery (Figma exports) lives in assets/activity. An empty `image` or
     avatar string still renders its slot, just without a picture. */
  var ICON = {
    pin:      { icon: 'map-pin.svg',     w: 15.8,  h: 20.3 },
    userPlus: { icon: 'user-plus.svg',   w: 21.3,  h: 17.3 },
    users:    { icon: 'users.svg',       w: 20.8,  h: 17.3 },
    calendar: { icon: 'calendar.svg',    w: 19.8,  h: 19.8 },
    card:     { icon: 'credit-card.svg', w: 19.8,  h: 14.8 },
    search:   { icon: 'search-zoom.svg', w: 17.8,  h: 17.8 },
    zap:      { icon: 'zap.svg',         w: 16.8,  h: 21.8 },
    chart:    { icon: 'bar-chart.svg',   w: 17.8,  h: 15.8 },
    bell:     { icon: 'bell.svg',        w: 19.8,  h: 20.8 },
    calendarPlus: { icon: 'calendar-plus.svg',   w: 19.8, h: 19.8 },
    sliders:      { icon: 'sliders.svg',         w: 17.8, h: 15.8 },
    clipboard:    { icon: 'clipboard-check.svg', w: 15.8, h: 19.8 },
    target:       { icon: 'target.svg',          w: 19.8, h: 19.8 },
    scale:        { icon: 'scale.svg',           w: 21.8, h: 19.8 },
    trophy:       { icon: 'trophy.svg',          w: 16.1, h: 18.8 },
    shuffle:      { icon: 'shuffle.svg',         w: 19.8, h: 17.8 },
    layers:       { icon: 'layers.svg',          w: 20.8, h: 20.3 }
  };
  function feat(ic, title, desc) { return { icon: ICON[ic], title: title, desc: desc }; }

  var ACTIVITIES = [
    {
      id: 'open-play',
      title: 'Open Play',
      desc: t('Find or create your game. Meet new players.', 'Cari atau buat permainan. Bertemu dengan pemain baru.'),
      icon: { on: 'icons/activity/padel.webp', off: 'icons/activity/padel.webp', fadeOff: true },
      tag: 'Open Play',
      hasRole: true,
      image: 'activity/open-play.webp',
      imageAlt: t('A padel player reaching up to serve', 'Pemain padel bersiap melakukan servis'),
      href: '#',
      roles: {
        host: {
          /* Figma: Activity/Open Play/Host (29770:10724). */
          features: [
            feat('calendarPlus', t('Create Sessions in Minutes', 'Buat Sesi dalam Hitungan Menit'), t('Set up your Open Play session quickly and easily.', 'Siapkan sesi Open Play dengan cepat dan mudah.')),
            feat('sliders', t('Control Your Session', 'Atur Sesi Sesuai Kebutuhan'), t('Set player limits and skill levels to suit your game.', 'Tentukan batas jumlah pemain dan tingkat kemampuan sesuai kebutuhan permainan.')),
            feat('clipboard', t('Manage Everything in One Place', 'Kelola Semua dalam Satu Tempat'), t('Keep track of participants and payments with less manual work.', 'Pantau peserta dan pembayaran dengan lebih praktis, tanpa banyak pekerjaan manual.'))
          ],
          giant: t('12,000+', '12.000+'),
          giantLabel: t('Sessions / month', 'Sesi / bulan'),
          cta: t('Learn How to Host', 'Pelajari Cara Menjadi Host'),
          /* The two roles used to share the activity's href, which meant the
             host CTA and the participant CTA led to the same place. Host has a
             page of its own now, so it carries its own destination. */
          href: page('open-play')
        },
        participant: {
          features: [
            feat('pin', t('Discover Nearby Sessions', 'Temukan Sesi Terdekat'), t('Find Open Play games happening near you.', 'Cari sesi Open Play yang berlangsung di sekitarmu.')),
            feat('userPlus', t('Join with Ease', 'Bergabung dengan Mudah'), t('Explore available sessions and join whenever you find one that suits you.', 'Ikuti sesi tanpa perlu repot mencari pemain lain untuk melengkapi permainan.')),
            feat('users', t('Play with Your Community', 'Bermain Bersama Komunitas'), t('Meet new people and connect with fellow players who share your passion.', 'Kenali pemain baru dan terhubung dengan sesama penggemar olahraga.'))
          ],
          giant: t('90,000+', '90.000+'),
          giantLabel: t('Active players', 'Pemain aktif'),
          cta: t('Find sessions near you', 'Cari Sesi di Sekitarmu'),
          /* Faces only on this side of the toggle: 90,000+ counts people, so
             showing a few makes the figure concrete. The host figure counts
             sessions, where a row of portraits would say nothing. */
          avatars: ['activity/avatar-1.webp?v=2', 'activity/avatar-2.webp?v=2', 'activity/avatar-3.webp?v=2', 'activity/avatar-4.webp?v=2', 'activity/avatar-5.webp?v=2']
        }
      },
      /* Rating and cities hidden for now. */
      micros: []
    },
    {
      id: 'open-match',
      title: 'Open Match',
      desc: t('Bring your team and play against another squad. Face off against rivals.', 'Bawa timmu dan tanding lawan tim lain. Taklukkan lawan tandingmu.'),
      icon: { on: 'icons/activity/open-match.svg', off: 'icons/activity/open-match-off.svg' },
      tag: 'Open Match',
      hasRole: false,
      image: 'activity/open-match.webp',
      imageAlt: t('Four players in a doubles match on a seaside padel court', 'Empat pemain bertanding ganda di lapangan padel tepi laut'),
      href: page('open-match'),
      /* Figma: Open Match active (29795:236, mobile 29821:691). The image carries a headline
         instead of a figure, beside a pair-vs-pair of faces; there is no role
         toggle and no micro-stats. */
      headline: t('Find Your Opponents', 'Temukan Lawanmu'),
      headlineSub: t('Discover 4-player competitive matches with players at your level.', 'Temukan pertandingan kompetitif 4 pemain bersama pemain dengan level yang serupa.'),
      versus: [['activity/avatar-1.webp?v=2', 'activity/avatar-3.webp?v=2'], ['activity/avatar-2.webp?v=2', 'activity/avatar-5.webp?v=2']],
      features: [
        feat('target', t('Challenge Other Players', 'Tantang Pemain Lain'), t('Set up a match and choose your preferred match format.', 'Buat pertandingan dan pilih format yang kamu inginkan.')),
        feat('scale', t('Find Balanced Matchups', 'Temukan Lawan yang Seimbang'), t('Use player ratings to find opponents at a similar skill level.', 'Manfaatkan rating pemain untuk menemukan lawan dengan tingkat kemampuan serupa.')),
        feat('trophy', t('Enjoy Focused Competition', 'Rasakan Kompetisi yang Lebih Seru'), t('Play a dedicated 4-player match where every point counts.', 'Nikmati pertandingan khusus 4 pemain, di mana setiap poin berarti.'))
      ],
      giant: '',
      giantLabel: '',
      /* Copy as in Figma — the EN one repeats the Host CTA; confirm with design. */
      cta: t('Learn How to Host', 'Telusuri Open Match'),
      micros: []
    },
    {
      /* Figma: Scoring active (29795:390, mobile 29821:791). A headline on the
         image, no figure, no role toggle and no micro-stats. The icon files
         keep their old GameTime names. */
      id: 'scoring',
      title: 'Scoring',
      desc: t('Play with various formats such as Americano, Mexicano, or Custom.', 'Bermain dengan berbagai format seperti Americano, Mexicano, atau Custom.'),
      icon: { on: 'icons/activity/gametime.svg', off: 'icons/activity/gametime-off.svg' },
      tag: 'Scoring',
      hasRole: false,
      image: 'activity/scoring.webp',
      imageAlt: t('A tennis player stretching for an overhead shot', 'Pemain tenis menjangkau bola untuk pukulan overhead'),
      href: page('scoring'),
      headline: t('Every Point Counts. Every Round Matters', 'Setiap Poin Berarti. Setiap Ronde Menentukan.'),
      features: [
        feat('shuffle', t('Automatically Generate Matchups', 'Bentuk Matchup Secara Otomatis'), t('Generate match pairings and rounds for your session without organizing them manually.', 'Buat pasangan pertandingan dan ronde untuk sesimu tanpa perlu mengaturnya secara manual.')),
        feat('layers', t('Multiple Competitive Formats', 'Beragam Format dan Kompetisi'), t('Play your way with Americano, Mexicano, or a custom format tailored to your session.', 'Pilih Americano, Mexicano, atau format custom sesuai kebutuhan sesi kamu.')),
        feat('chart', t('Live Scores & Standings', 'Skor dan Klasemen Langsung'), t('Record match results and track standings to keep everyone engaged throughout the session.', 'Pantau hasil pertandingan dan klasemen selama sesi berlangsung, dengan hasil setiap pemain ditampilkan secara real-time di profil masing-masing.'))
      ],
      giant: '',
      giantLabel: '',
      cta: t('Explore Scoring', 'Telusuri Scoring'),
      micros: []
    }
  ];

  var ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ESCAPES[c]; }); }

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Drawn, not typed: the ↗ glyph differs per platform and sits off the
     baseline. ARROW (CTA) is the same arrow the page already uses for .hlink;
     the open tab points straight ahead, at the panel (Figma 29794:11136). */
  var ARROW =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M8 16L16 8"/><path d="M9 8h7v7"/></svg>';

  var ARROW_RIGHT =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8333" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M5.875 10h8.25"/><path d="M9.41 5.286L14.125 10 9.41 14.714"/></svg>';

  var STAR =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 2l2.9 6.26 6.85.62-5.18 4.54 1.55 6.72L12 17.1 5.88 20.66l1.55-6.72L2.25 8.88l6.85-.62L12 2z"/>' +
    '</svg>';

  /* The visible names of the two roles, on the toggle and in the chip (CSS
     uppercases them). The keys themselves stay English in both languages. */
  var ROLE = { participant: t('participant', 'peserta'), host: 'host' };

  /* index.html carries the English heading; only Indonesian rewrites it. */
  if (LANG === 'id') {
    root.querySelector('.actb__eyebrow').textContent = 'Aktivitas';
    root.querySelector('.actb__title').innerHTML =
      'Ikut aktivitas olahraga, <span class="actb__nb">tanpa ribet.</span>';
    tabsEl.setAttribute('aria-label', 'Aktivitas');
  }

  var tab = 0;
  var role = 'participant';

  /* ---- Data ---------------------------------------------------------------- */
  /* Flattens the role dimension away so render() only ever sees one shape. */
  function dataFor(a, asRole) {
    if (!a.hasRole) return a;

    var r = a.roles[asRole];
    return {
      id: a.id, title: a.title, tag: a.tag, hasRole: true,
      /* A role may point somewhere of its own — host has its own page, while
         participant still falls back to the activity's. */
      image: a.image, imageAlt: a.imageAlt, href: r.href || a.href, micros: a.micros,
      features: r.features,
      giant: r.giant, giantLabel: r.giantLabel, cta: r.cta,
      avatars: r.avatars
    };
  }

  /* ---- Tabs ---------------------------------------------------------------- */
  var tabs = ACTIVITIES.map(function (a, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'actb__tab';
    b.setAttribute('role', 'tab');
    b.id = 'actb-tab-' + a.id;
    b.setAttribute('aria-controls', 'actb-panel');
    /* Tab mark (Figma 27233:26128 / 26437:9176): in colour on the open tab,
       grey on the others. Both states are in the markup and CSS shows one, so
       switching tabs never waits on an image request. */
    var ic = a.icon
      ? '<span class="actb__tab-icon' + (a.icon.fadeOff ? ' actb__tab-icon--fade' : '') + '" aria-hidden="true">' +
          '<img class="actb__tab-icon-on" src="' + esc(ASSETS + a.icon.on) + '" alt="" width="48" height="48">' +
          '<img class="actb__tab-icon-off" src="' + esc(ASSETS + a.icon.off) + '" alt="" width="48" height="48">' +
        '</span>'
      : '';
    /* The name is the title alone; the line under it is announced as the
       description, so screen readers do not hear one long tab name. */
    b.setAttribute('aria-labelledby', b.id + '-title');
    b.setAttribute('aria-describedby', b.id + '-desc');
    b.innerHTML =
      '<span class="actb__tab-head">' + ic +
        '<span class="actb__tab-title" id="' + b.id + '-title">' + esc(a.title) + '</span>' +
        '<span class="actb__tab-arrow">' + ARROW_RIGHT + '</span>' +
      '</span>' +
      '<span class="actb__tab-desc" id="' + b.id + '-desc">' + esc(a.desc) + '</span>';
    b.addEventListener('click', function () { selectTab(i); });
    b.addEventListener('keydown', function (e) { onTabKey(e, i); });
    tabsEl.appendChild(b);
    return b;
  });

  function onTabKey(e, i) {
    var next = null;
    if (e.key === 'ArrowDown') next = (i + 1) % tabs.length;
    else if (e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    selectTab(next);
    tabs[next].focus();
  }

  function renderTabs() {
    tabs.forEach(function (b, i) {
      var on = i === tab;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      /* Roving tabindex: the tablist is one stop, arrows move within it. */
      b.tabIndex = on ? 0 : -1;
    });
  }

  /* ---- Panel --------------------------------------------------------------- */
  function microsHTML(micros) {
    return micros.map(function (m, i) {
      /* A divider belongs BETWEEN micros — with a single micro there is nothing
         to divide, so Open Match shows none. */
      var div = i === 0 ? '' : '<span class="actb__mdiv" aria-hidden="true"></span>';
      var star = m.star ? STAR : '';
      return div +
        '<div class="actb__micro">' +
          '<span class="actb__micro-val">' + star + esc(m.value) + '</span>' +
          '<span class="actb__micro-lbl">' + esc(m.label) + '</span>' +
        '</div>';
    }).join('');
  }

  /* Decorative (aria-hidden, empty alt): four unnamed faces announced one by
     one is noise. They sit on the photo, opposite the figure. */
  function proofHTML(list) {
    if (!list || !list.length) return '';
    return '<div class="actb__avatars" aria-hidden="true">' +
        list.map(function (f) {
          return f
            ? '<img class="actb__avatar" src="' + esc(ASSETS + f) + '" alt="">'
            : '<span class="actb__avatar actb__avatar--empty"></span>';
        }).join('') +
      '</div>';
  }

  /* Open Match: two pairs of faces either side of "vs". Decorative — the
     headline says what the picture means. */
  function versusHTML(pairs) {
    if (!pairs || !pairs.length) return '';
    function face(f) {
      return f
        ? '<img class="actb__vs-face" src="' + esc(ASSETS + f) + '" alt="">'
        : '<span class="actb__vs-face actb__vs-face--empty"></span>';
    }
    return '<div class="actb__vs" aria-hidden="true">' +
      pairs.map(function (p) {
        return '<span class="actb__vs-pair">' + p.map(face).join('') + '</span>';
      }).join('<span class="actb__vs-word">vs</span>') +
    '</div>';
  }

  /* What sits over the photo: a big figure (Open Play) or a headline
     (Open Match, Scoring). */
  function overlayHTML(d) {
    if (d.giant) {
      return '<div class="actb__overlay">' +
          '<span class="actb__giant">' + esc(d.giant) + '</span>' +
          '<span class="actb__giant-lbl">' + esc(d.giantLabel) + '</span>' +
        '</div>' + proofHTML(d.avatars);
    }
    if (d.headline) {
      return '<div class="actb__overlay' + (d.versus ? ' actb__overlay--vs' : '') + '">' +
          '<p class="actb__headline">' + esc(d.headline) + '</p>' +
          (d.headlineSub ? '<span class="actb__giant-lbl actb__headline-sub">' + esc(d.headlineSub) + '</span>' : '') +
        '</div>' + versusHTML(d.versus);
    }
    return '';
  }

  function rolesHTML(active) {
    return '<div class="actb__roles" role="group" aria-label="' + t('Point of view', 'Sudut pandang') + '">' +
      ['participant', 'host'].map(function (r) {
        return '<button type="button" class="actb__role" data-role="' + r + '" ' +
               'aria-pressed="' + (r === active ? 'true' : 'false') + '">' + ROLE[r] + '</button>';
      }).join('') +
      '</div>';
  }

  /* Icon tile + title + one line of description (Figma: Activity / Feature item). */
  function featuresHTML(list) {
    if (!list || !list.length) return '';
    return '<ul class="actb__features">' + list.map(function (f) {
      return '<li class="actb__feature">' +
        '<span class="actb__ficon" aria-hidden="true">' +
          '<img src="' + esc(ASSETS + 'icons/' + f.icon.icon) + '" alt="" ' +
          'width="' + f.icon.w + '" height="' + f.icon.h + '">' +
        '</span>' +
        '<span class="actb__ftext"><span class="actb__ftitle">' + esc(f.title) + '</span>' +
        '<span class="actb__fdesc">' + esc(f.desc) + '</span></span>' +
      '</li>';
    }).join('') + '</ul>';
  }

  /* `bare` leaves the photo out: the height probe only needs the box. */
  function panelHTML(d, asRole, bare) {
    /* On Open Play the chip carries the role too — "OPEN PLAY · HOST" — so the
       point of view is stated on the image, not only on the toggle below it.
       The others have no role, so it stays a single label. */
    var chip = esc(d.tag) + (d.hasRole
      ? '<i class="actb__chip-sep" aria-hidden="true"></i>' + esc(ROLE[asRole])
      : '');

    /* No heading here on purpose: the active tab and the chip on the image
       both already say the activity name. The panel is still named for
       assistive tech via aria-labelledby on the tab. */
    return '<div class="actb__media actb__media--' + d.id + (d.image ? '' : ' actb__media--empty') + '">' +
        (d.image && !bare ? '<img src="' + esc(ASSETS + d.image) + '" alt="' + esc(d.imageAlt) + '">' : '') +
        '<span class="actb__scrim" aria-hidden="true"></span>' +
        '<span class="actb__chip">' + chip + '</span>' +
        (bare ? '' : overlayHTML(d)) +
      '</div>' +
      (d.hasRole ? rolesHTML(asRole) : '') +
      featuresHTML(d.features) +
      '<div class="actb__foot">' +
        (d.micros.length ? '<div class="actb__micros">' + microsHTML(d.micros) + '</div>' : '') +
        '<a class="actb__cta" href="' + esc(d.href) + '">' + esc(d.cta) + ARROW + '</a>' +
      '</div>';
  }

  function renderPanel(quiet) {
    var d = dataFor(ACTIVITIES[tab], role);
    panel.innerHTML = panelHTML(d, role);

    panel.setAttribute('aria-labelledby', 'actb-tab-' + d.id);

    if (!quiet) {
      [].forEach.call(panel.querySelectorAll('[data-role]'), function (b) {
        b.addEventListener('click', function () { setRole(b.dataset.role); });
      });
    }

    if (!reduce && !quiet) restartEnter();
  }

  /* Re-adding the class alone does nothing — the browser has not finished the
     previous animation record until layout is read. Forcing a reflow between
     the remove and the add is what makes it replay. */
  function restartEnter() {
    panel.classList.remove('actb__panel--enter');
    void panel.offsetWidth;
    panel.classList.add('actb__panel--enter');
  }

  /* ---- State --------------------------------------------------------------- */
  function selectTab(i) {
    if (i === tab) return;
    tab = i;
    renderTabs();
    renderPanel();
  }

  /* Participant ↔ Host is the same activity seen from another side: the photo
     is the same, so it must not blink. Instead of rebuilding the panel (which
     recreated the <img> — a dark frame while it decoded — and replayed the
     whole rise + avatar pops), the photo and the toggle stay put and only the
     words swap, with a short, quiet crossfade. */
  function setRole(r) {
    if (r === role) return;
    role = r;
    var oldMedia = panel.querySelector('.actb__media');
    var oldRoles = panel.querySelector('.actb__roles');
    if (reduce || !oldMedia || !oldRoles) { renderPanel(); return; }

    var keepImg = oldMedia.querySelector('img');
    renderPanel(true);
    var media = panel.querySelector('.actb__media');
    var img = media.querySelector('img');
    if (keepImg && img && keepImg.getAttribute('src') === img.getAttribute('src')) media.replaceChild(keepImg, img);
    var roles = panel.querySelector('.actb__roles');
    roles.parentNode.replaceChild(oldRoles, roles);
    [].forEach.call(oldRoles.querySelectorAll('[data-role]'), function (b) {
      b.setAttribute('aria-pressed', b.dataset.role === role ? 'true' : 'false');
    });
    panel.classList.remove('actb__panel--enter', 'actb__panel--swap');
    void panel.offsetWidth;
    panel.classList.add('actb__panel--swap');
  }

  /* ---- Steady height --------------------------------------------------------
     The tabs are centred against the panel, and Open Play is taller than the
     others (it has the role toggle). Left alone, every switch would move the
     tabs under the pointer and shift the page below. Side by side, the panel
     therefore always reserves the height of the tallest state. Stacked, the
     tabs sit above the panel and nothing moves, so nothing is reserved. */
  var wide = matchMedia('(min-width: 901px)');
  function reserveHeight() {
    panel.style.minHeight = '';
    if (!wide.matches) return;
    var probe = document.createElement('div');
    probe.className = 'actb__panel actb__panel--probe';
    probe.setAttribute('aria-hidden', 'true');
    probe.style.width = panel.getBoundingClientRect().width + 'px';
    root.appendChild(probe);
    var max = 0;
    ACTIVITIES.forEach(function (a) {
      (a.hasRole ? Object.keys(a.roles) : [role]).forEach(function (r) {
        probe.innerHTML = panelHTML(dataFor(a, r), r, true);
        max = Math.max(max, probe.offsetHeight);
      });
    });
    root.removeChild(probe);
    panel.style.minHeight = max + 'px';
  }

  renderTabs();
  renderPanel();
  reserveHeight();

  var resizeTimer = 0, lastWidth = innerWidth;
  addEventListener('resize', function () {
    if (innerWidth === lastWidth) return;   /* phone URL bar, not a real resize */
    lastWidth = innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(reserveHeight, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reserveHeight);

})();
