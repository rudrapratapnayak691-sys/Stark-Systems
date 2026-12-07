/**
 * HERO ARMORY — Main Application
 */

document.addEventListener('DOMContentLoaded', () => {
  // Init systems
  if (window.Anim) Anim.init();

  // Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }

  // Render armor gallery if present
  const armorGrid = document.getElementById('armor-grid');
  if (armorGrid && window.ArmorUI && window.HERO_DB) {
    ArmorUI.renderGrid(armorGrid, HERO_DB.ARMORS);

    // Filters
    const searchInput = document.getElementById('armor-search');
    const chips = document.querySelectorAll('[data-filter]');
    let currentFilters = { generation: 'all', category: 'all', sort: 'designation' };

    function applyFilters() {
      const q = searchInput ? searchInput.value : '';
      const results = window.Search.searchArmors(q, currentFilters);
      ArmorUI.renderGrid(armorGrid, results);
    }

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const group = chip.dataset.filterGroup;
        const value = chip.dataset.filter;
        // deactivate siblings
        document.querySelectorAll(`[data-filter-group="${group}"]`).forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentFilters[group] = value;
        applyFilters();
      });
    });
  }

  // Character grid
  const charGrid = document.getElementById('char-grid');
  if (charGrid && window.HERO_DB) {
    charGrid.innerHTML = HERO_DB.CHARACTERS.map(c => `
      <article class="char-card" data-id="${c.id}">
        <div class="char-avatar">${c.name.charAt(0)}</div>
        <div class="char-info">
          <div class="name">${c.name}</div>
          <div class="universe">${c.universe}</div>
        </div>
      </article>
    `).join('');

    charGrid.querySelectorAll('.char-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        const char = HERO_DB.CHARACTERS.find(c => c.id === id);
        if (!char) return;
        openCharacterModal(char);
      });
    });
  }

  // Global search
  const globalSearch = document.getElementById('global-search');
  const suggestBox = document.getElementById('search-suggestions');
  if (globalSearch && suggestBox && window.Search) {
    globalSearch.addEventListener('input', () => {
      const q = globalSearch.value;
      const suggestions = Search.suggestions(q);
      if (!suggestions.length) {
        suggestBox.innerHTML = '';
        suggestBox.classList.add('hidden');
        return;
      }
      suggestBox.classList.remove('hidden');
      suggestBox.innerHTML = suggestions.map(s => `
        <button class="suggest-item" data-type="${s.type}" data-id="${s.id}">${s.label}</button>
      `).join('');

      suggestBox.querySelectorAll('.suggest-item').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.dataset.type === 'armor') {
            ArmorUI.openDetail(btn.dataset.id);
          } else {
            const char = HERO_DB.CHARACTERS.find(c => c.id === btn.dataset.id);
            if (char) openCharacterModal(char);
          }
          suggestBox.classList.add('hidden');
          globalSearch.value = '';
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-box')) {
        suggestBox?.classList.add('hidden');
      }
    });
  }

  // Random hero button
  const randomBtn = document.getElementById('random-hero');
  if (randomBtn) {
    randomBtn.addEventListener('click', () => {
      const chars = HERO_DB?.CHARACTERS || [];
      if (!chars.length) return;
      const char = chars[Math.floor(Math.random() * chars.length)];
      openCharacterModal(char);
    });
  }

  // Scan armor CTA on homepage
  const scanCta = document.getElementById('open-scanner');
  if (scanCta) {
    scanCta.addEventListener('click', () => {
      const armors = HERO_DB?.ARMORS || [];
      const a = armors.find(x => x.id === 'mark-lxxxv') || armors[armors.length - 1];
      if (a) ArmorUI.runScanner(a);
    });
  }

  // Restore compare bar
  if (window.Storage && window.ArmorUI) {
    ArmorUI.updateCompareBar(Storage.getCompare());
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

function openCharacterModal(char) {
  let modal = document.getElementById('char-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'char-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="scanner-panel" style="max-width:560px;max-height:90vh;overflow-y:auto">
      <div class="scanner-header">
        <h3>${char.name.toUpperCase()}</h3>
        <button class="close-modal">✕</button>
      </div>
      <div class="eyebrow" style="margin-bottom:0.5rem">${char.realName || ''} · ${char.universe}</div>
      <div class="scan-result">
        <div><span class="highlight">FIRST APPEARANCE</span><br><span class="value">${char.firstAppearance}</span></div>
        <div style="margin-top:0.9rem"><span class="highlight">ORIGIN</span><br><span class="value">${char.origin}</span></div>
        <div style="margin-top:0.9rem"><span class="highlight">POWERS</span><br><span class="value">${(char.powers || []).join(' · ')}</span></div>
        <div style="margin-top:0.9rem"><span class="highlight">EQUIPMENT</span><br><span class="value">${(char.equipment || []).join(' · ')}</span></div>
        <div style="margin-top:0.9rem"><span class="highlight">KNOWN SUITS</span><br><span class="value">${(char.suits || []).join(' · ')}</span></div>
        <div style="margin-top:0.9rem"><span class="highlight">RELATED</span><br><span class="value">${(char.related || []).join(' · ')}</span></div>
      </div>
    </div>
  `;
  modal.classList.add('open');
  modal.querySelector('.close-modal').onclick = () => modal.classList.remove('open');
  modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('open'); };
}
EOF