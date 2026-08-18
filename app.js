(function () {
  'use strict';

  var ACTIVITY_ICONS = {
    boss: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#db7750" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 24C8 17 10 8 10 8s10 1 15 10M47 24c9-7 7-16 7-16s-10 1-15 10"/><path d="M16 27c0-10 7-17 16-17s16 7 16 17v10c0 11-7 19-16 19s-16-8-16-19z"/><path d="m24 34 5 3-5 3m16-6-5 3 5 3M27 48h10"/></g></svg>',
    charm: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#aa7be2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M32 7c8 0 13 6 13 13 0 8-5 11-9 15v19H28V35c-4-4-9-7-9-15 0-7 5-13 13-13Z"/><path d="M24 55h16M27 18h10M32 13v10"/></g></svg>',
    cube: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#c39ae8" stroke-width="4" stroke-linejoin="round"><path d="M32 5 55 18v28L32 59 9 46V18z"/><path d="m9 18 23 14 23-14M32 32v27"/><path d="m21 12 23 14" opacity=".45"/></g></svg>',
    helltide: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M34 6c2 10-7 14-5 23 1 4 5 7 8 3 4-6-1-12 4-16 12 10 15 22 8 33-8 13-28 13-37 1C2 36 13 23 23 16c0 8 2 12 6 10 4-2 1-9 5-20Z" fill="none" stroke="#e05f43" stroke-width="4" stroke-linejoin="round"/><path d="M32 35c8 7 7 16 0 20-8-4-9-13 0-20Z" fill="none" stroke="#f2a15c" stroke-width="4"/></svg>',
    jeweler: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#73b9ee" stroke-width="4" stroke-linejoin="round"><path d="m32 6 21 19-21 33L11 25z"/><path d="M11 25h42M21 14l11 11 11-11M21 25l11 33 11-33"/></g></svg>',
    rune: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#7aa9e8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8v48M17 18l24 14-24 14M41 12v40M29 25l12-13M29 39l12 13"/></g></svg>',
    rupture: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#b778ef" stroke-width="4" stroke-linecap="round"><ellipse cx="32" cy="32" rx="15" ry="25"/><path d="M32 8c7 8-9 12 0 20s-7 12 0 20 0 8 0 8"/><path d="M12 20 6 15m46 5 6-5M12 44l-6 5m46-5 6 5"/></g></svg>',
    salvage: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#9ca1aa" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="m14 50 18-18M27 14l23 23M33 8l23 23-6 6-23-23z"/><path d="M11 43 21 53 12 58 6 52z"/></g></svg>',
    seal: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#d7a85b" stroke-width="4"><circle cx="32" cy="32" r="23"/><path d="M32 13 38 25 51 27 41 37 44 51 32 44 20 51 23 37 13 27 26 25Z"/></g></svg>',
    undercity: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#d0aa63" stroke-width="4" stroke-linejoin="round"><path d="M10 53h44M14 45h36M18 37h28M22 29h20M26 21h12M30 13h4"/><path d="M14 45v8m36-8v8M22 29v8m20-8v8"/></g></svg>',
    warplan: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#d8b46b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8h38v48H13z"/><path d="M21 18h22M21 28h14M21 38h22"/><path d="m39 31 9 9-9 9"/></g></svg>',
    whisper: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#6fb4a0" stroke-width="4" stroke-linecap="round"><path d="M32 57V25M32 29c-7-9-16-9-22-5 4 8 11 12 22 9M32 37c8-10 17-9 22-4-5 8-12 11-22 8M32 23c-5-9 0-16 5-19 6 7 5 14-5 23"/><path d="M20 57h24"/></g></svg>'
  };

  var SLOT_ICONS = {};
  var slotNames = ['helm', 'chest', 'gloves', 'pants', 'boots', 'amulet', 'ring', 'dagger', 'focus', 'mace', 'shield'];
  var slotSvgCache = {};

  var registry = window.BUILD_REGISTRY;
  if (!registry) {
    console.error('Build registry not loaded');
    return;
  }

  var buildIds = Object.keys(registry);
  var currentBuildId = localStorage.getItem('d4-build-id') || buildIds[0];
  if (!registry[currentBuildId]) currentBuildId = buildIds[0];

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function activityIcon(name) {
    var svg = ACTIVITY_ICONS[name] || ACTIVITY_ICONS.rune;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function slotIconUrl(name) {
    return 'icons/slots/' + name + '.svg';
  }

  function itemIconUrl(name) {
    return 'icons/items/' + name + '.webp';
  }

  function gearIcon(item) {
    if (item.itemIcon) {
      return '<img class="gear-icon item-icon" src="' + esc(itemIconUrl(item.itemIcon)) + '" alt="" loading="lazy">';
    }
    var slot = item.slotIcon || 'helm';
    return '<img class="gear-icon slot-icon" src="' + esc(slotIconUrl(slot)) + '" alt="" loading="lazy">';
  }

  function gearCard(item) {
    return (
      '<article class="gear-card ' + esc(item.type) + '" data-search="' +
      esc((item.slot + ' ' + item.ru + ' ' + item.en + ' ' + item.sockets + ' ' + item.note + ' ' + item.source).toLowerCase()) +
      '"><div class="slot-row"><div class="slot-name">' + esc(item.slot) + '</div>' +
      gearIcon(item) +
      '</div><div class="item-ru">' + esc(item.ru) + '</div><div class="item-en">' + esc(item.en) +
      '</div><div class="sockets">' + esc(item.sockets) + '</div><div class="gear-note">' + esc(item.note) +
      '</div><div class="gear-source"><img src="' + activityIcon(item.sourceIcon) + '" alt=""><span>' + esc(item.source) + '</span></div></article>'
    );
  }

  function priorityRows(items) {
    return items.map(function (x) {
      return (
        '<div class="priority-row"><div class="rank">' + esc(x.rank) + '</div><div><div class="priority-ru">' + esc(x.ru) +
        '</div><div class="priority-en">' + esc(x.en) + '</div>' +
        (x.note ? '<div class="priority-note">' + esc(x.note) + '</div>' : '') +
        '</div><div class="grade grade-' + esc(x.grade) + '">' + esc(x.grade) + '</div></div>'
      );
    }).join('');
  }

  function farmCard(f) {
    var ms = f.labels.map(function (l, idx) {
      var cls = f.methods[idx] || '';
      return '<span class="method ' + esc(cls) + '">' + esc(l) + '</span>';
    }).join('');
    var lines = f.lines.map(function (x) { return '<div class="farm-line">' + x + '</div>'; }).join('');
    var links = (f.sources || []).map(function (s) {
      return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a>';
    }).join(' · ');
    return (
      '<article class="farm-card"><div class="farm-head"><img src="' + activityIcon(f.icon) + '" alt=""><div><div class="farm-title">' +
      esc(f.title) + '</div><div class="farm-en">' + esc(f.en) + '</div></div></div><div class="method-row">' + ms +
      '</div><div class="farm-lines">' + lines + '</div><div class="farm-tip">' + esc(f.tip) +
      '</div><div class="source-links">' + links + '</div></article>'
    );
  }

  function mini(items) {
    return items.map(function (x) {
      return x.slot.padEnd(14, ' ') + ' — ' + x.ru;
    }).join('\n');
  }

  function renderBuild(d) {
    document.title = 'Diablo IV — ' + d.title;
    document.getElementById('heroTitle').innerHTML = (function () {
      var html = esc(d.title);
      if (d.titleAccent) html = html.replace(esc(d.titleAccent), '<span>' + esc(d.titleAccent) + '</span>');
      return html;
    })();
    document.getElementById('heroSub').textContent = d.subtitle;
    document.getElementById('heroBadges').innerHTML = d.badges.map(function (b) {
      var cls = /starter/i.test(b) ? ' badge-starter' : /эпох|mythic|t12/i.test(b) ? ' badge-mythic' : '';
      return '<span class="badge' + cls + '">' + esc(b) + '</span>';
    }).join('');
    document.getElementById('heroSource').href = d.sourceUrl;

    if (d.sections) {
      document.getElementById('starterKicker').textContent = d.sections.starterKicker || 'STARTER';
      document.getElementById('starterTitle').textContent = d.sections.starterTitle || 'Комплект на 900 силы предмета';
      document.getElementById('starterDesc').textContent = d.sections.starterDesc || '';
      document.getElementById('endgameKicker').textContent = d.sections.endgameKicker || 'ENDGAME';
      document.getElementById('endgameTitle').textContent = d.sections.endgameTitle || 'Эпохальный / Mythic — финальная версия';
      document.getElementById('endgameDesc').textContent = d.sections.endgameDesc || '';
    } else {
      document.getElementById('starterKicker').textContent = 'STARTER';
      document.getElementById('starterTitle').textContent = 'Комплект на 900 силы предмета';
      document.getElementById('starterDesc').textContent = 'Сначала закрываем механику билда и базы 900. Дорогие ресурсы вкладываем уже после этого.';
      document.getElementById('endgameKicker').textContent = 'ENDGAME';
      document.getElementById('endgameTitle').textContent = 'Эпохальный / Mythic — финальная версия';
      document.getElementById('endgameDesc').textContent = 'Финальный вариант с эпохальными уникалками и оптимальными аспектами под Torment 10+.';
    }

    document.getElementById('charmSetTitle').textContent = d.charmSetName;
    document.getElementById('charmSetEn').textContent = d.charmSetEn;

    document.getElementById('starterGrid').innerHTML = d.starter.map(gearCard).join('');
    document.getElementById('endgameGrid').innerHTML = d.endgame.map(gearCard).join('');

    document.getElementById('sealPriority').innerHTML = priorityRows(d.seal.priority);
    document.getElementById('sealCaveat').textContent = d.seal.caveat;
    document.getElementById('sealAcquire').innerHTML = '<b>Где взять:</b> ' + esc(d.seal.acquire);

    document.getElementById('harashPieces').innerHTML = d.charms.pieces.map(function (x) {
      return '<div class="harash-piece">' + esc(x) + '</div>';
    }).join('');
    document.getElementById('charmSetup').textContent = d.charms.setup;
    document.getElementById('charmPriority').innerHTML = priorityRows(d.charms.priority);
    document.getElementById('cubeNote').textContent = d.charms.cube;
    document.getElementById('charmAcquire').innerHTML = '<b>Где взять:</b> ' + esc(d.charms.acquire);

    document.getElementById('runeGrid').innerHTML = d.runes.map(function (r) {
      return (
        '<article class="rune-card ' + (r.priority === 1 ? 'primary' : '') + '"><div class="rune-priority">ПРИОРИТЕТ ' + r.priority +
        '</div><div class="rune-pair"><span class="rune-pill">' + esc(r.name) + '</span><span>+</span><span class="rune-pill">' + esc(r.pair) +
        '</span></div><h3>' + esc(r.title) + '</h3><div class="rune-kind">' + esc(r.en) + ' + ' + esc(r.pairEn) +
        '</div><div class="rune-effect">' + esc(r.effect) + '</div><div class="rune-source"><img src="' + activityIcon('undercity') +
        '" alt=""><span>' + esc(r.farm) + '</span></div></article>'
      );
    }).join('');

    document.getElementById('runeFarm').innerHTML = '<div class="callout good">' + esc(d.runeFarm) + '</div>';
    document.getElementById('gemGrid').innerHTML = d.gems.map(function (g) {
      return '<div class="gem"><div class="gem-slot">' + esc(g.slot) + '</div><div class="gem-name">' + esc(g.gem) + '</div><div class="gem-en">' + esc(g.en) + '</div></div>';
    }).join('');

    document.getElementById('activityLegend').innerHTML = d.farmActivities.map(function (a) {
      return '<div class="activity-chip"><img src="' + activityIcon(a.icon) + '" alt=""><span>' + esc(a.name) + '</span></div>';
    }).join('');

    document.getElementById('farmGrid').innerHTML = d.farm.map(farmCard).join('');
    document.getElementById('farmRoute').innerHTML = d.farmRoute.map(function (r, i) {
      return (
        '<div class="route-step"><div class="route-num">0' + (i + 1) + '</div><img src="' + activityIcon(r.icon) +
        '" alt=""><div class="route-title">' + esc(r.title) + '</div><div class="route-note">' + esc(r.note) + '</div></div>'
      );
    }).join('');

    document.getElementById('keepList').innerHTML = d.keep.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    document.getElementById('salvageList').innerHTML = d.salvage.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    document.getElementById('progression').innerHTML = d.progression.map(function (x, i) {
      return '<div class="timeline-step"><div class="step-num">ШАГ ' + (i + 1) + '</div><div class="step-text">' + esc(x) + '</div></div>';
    }).join('');

    document.getElementById('starterMini').textContent = mini(d.starter);
    document.getElementById('endgameMini').textContent = mini(d.endgame);

    filterStarter();
  }

  function renderBuildSwitcher() {
    var nav = document.getElementById('buildSwitcher');
    nav.innerHTML = buildIds.map(function (id) {
      var b = registry[id];
      var active = id === currentBuildId ? ' is-active' : '';
      var short = id === 'dread-claws' ? 'Warlock' : 'Paladin';
      return '<button type="button" class="build-btn' + active + '" data-build="' + esc(id) + '">' + esc(short) + '<span>' + esc(b.titleAccent) + '</span></button>';
    }).join('');

    nav.querySelectorAll('[data-build]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-build');
        if (id === currentBuildId) return;
        currentBuildId = id;
        localStorage.setItem('d4-build-id', id);
        nav.querySelectorAll('.build-btn').forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-build') === id);
        });
        renderBuild(registry[id]);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  var tabs = [].slice.call(document.querySelectorAll('[data-tab]'));
  var panels = [].slice.call(document.querySelectorAll('[data-panel]'));
  document.body.classList.add('js-ready');

  function activateTab(id, changeHash) {
    if (!document.getElementById(id)) id = 'starter';
    tabs.forEach(function (t) {
      t.classList.toggle('is-active', t.getAttribute('data-tab') === id);
    });
    panels.forEach(function (p) {
      p.hidden = p.id !== id;
    });
    if (changeHash && location.hash !== '#' + id) {
      history.replaceState(null, '', '#' + id);
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function (e) {
      e.preventDefault();
      activateTab(tab.getAttribute('data-tab'), true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  window.addEventListener('hashchange', function () {
    activateTab(location.hash.slice(1) || 'starter', false);
  });

  var search = document.getElementById('starterSearch');
  var clearBtn = document.getElementById('clearStarter');

  function filterStarter() {
    var q = search.value.trim().toLowerCase();
    document.querySelectorAll('#starterGrid .gear-card').forEach(function (card) {
      card.classList.toggle('filtered-out', q && card.getAttribute('data-search').indexOf(q) === -1);
    });
  }

  search.addEventListener('input', filterStarter);
  clearBtn.addEventListener('click', function () {
    search.value = '';
    filterStarter();
    search.focus();
  });

  renderBuildSwitcher();
  renderBuild(registry[currentBuildId]);
  activateTab(location.hash.slice(1) || 'starter', false);
})();
