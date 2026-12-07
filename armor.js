/**
 * HERO ARMORY — Armor rendering & scanner
 */

const ArmorUI = {
  renderCard(armor, { showFav = true } = {}) {
    const isFav = window.Storage?.isFavorite(armor.id);
    return `
      <article class="armor-card" data-id="${armor.id}" data-category="${armor.category}" data-generation="${armor.generation}">
        <button class="fav-btn ${isFav ? 'active' : ''}" data-fav="${armor.id}" aria-label="Toggle favorite">
          <svg viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </button>
        <div class="armor-card-visual">
          <div class="scan-overlay"></div>
          <div class="ring"></div>
          <div class="mark">${armor.designation.replace('Mark ', 'M')}</div>
        </div>
        <div class="armor-card-body">
          <div class="name">${armor.name}</div>
          <div class="meta">${armor.universe} · ${armor.firstAppearance}</div>
          <div class="tags">
            <span class="tag">${armor.category}</span>
            <span class="tag gold">${armor.generation}</span>
          </div>
        </div>
      </article>
    `;
  },

  renderGrid(container, armors) {
    if (!container) return;
    if (!armors.length) {
      container.innerHTML = `<p class="text-muted" style="grid-column:1/-1;text-align:center;padding:3rem 0">No armors match your filters.</p>`;
      return;
    }
    container.innerHTML = armors.map(a => this.renderCard(a)).join('');
    this.bindCardEvents(container);
  },

  bindCardEvents(container) {
    container.querySelectorAll('.armor-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.fav-btn')) return;
        const id = card.dataset.id;
        this.openDetail(id);
      });
    });

    container.querySelectorAll('.fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.fav;
        const active = window.Storage.toggleFavorite(id);
        btn.classList.toggle('active', active);
        const path = btn.querySelector('path') || btn.querySelector('svg');
        if (path) {
          const svg = btn.querySelector('svg');
          if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
        }
      });
    });
  },

  openDetail(id) {
    const armor = (window.HERO_DB?.ARMORS || []).find(a => a.id === id);
    if (!armor) return;
    window.Storage?.addRecent(id);

    // Simple in-page detail modal for SPA-like feel
    let modal = document.getElementById('armor-detail-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'armor-detail-modal';
      modal.className = 'modal-overlay';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="scanner-panel" style="max-width:640px;max-height:90vh;overflow-y:auto">
        <div class="scanner-header">
          <h3>${armor.designation}</h3>
          <button class="close-modal" aria-label="Close">✕</button>
        </div>
        <div style="margin-bottom:1.25rem">
          <div class="eyebrow" style="margin-bottom:0.35rem">${armor.fullName}</div>
          <p class="text-muted" style="font-size:0.9rem">${armor.universe} · ${armor.continuity}</p>
        </div>
        <div class="scan-result">
          <div><span class="highlight">FIRST APPEARANCE</span><br><span class="value">${armor.firstAppearance}</span></div>
          <div style="margin-top:0.85rem"><span class="highlight">CREATOR</span><br><span class="value">${armor.creator}</span></div>
          <div style="margin-top:0.85rem"><span class="highlight">TECHNOLOGY</span><br><span class="value">${armor.technology}</span></div>
          <div style="margin-top:0.85rem"><span class="highlight">WEAPONS</span><br><span class="value">${(armor.weapons || []).join(' · ')}</span></div>
          <div style="margin-top:0.85rem"><span class="highlight">ABILITIES</span><br><span class="value">${(armor.abilities || []).join(' · ')}</span></div>
          <div style="margin-top:0.85rem"><span class="highlight">SPECIAL FEATURES</span><br><span class="value">${(armor.specialFeatures || []).join(' · ')}</span></div>
          <div style="margin-top:0.85rem"><span class="highlight">STRENGTHS</span><br><span class="value">${(armor.strengths || []).join(' · ')}</span></div>
          <div style="margin-top:0.85rem"><span class="highlight">LIMITATIONS</span><br><span class="value">${(armor.weaknesses || []).join(' · ')}</span></div>
          <div style="margin-top:0.85rem"><span class="highlight">NOTES</span><br><span class="value">${armor.facts || '—'}</span></div>
        </div>
        <div style="margin-top:1.75rem;display:flex;gap:0.75rem;flex-wrap:wrap">
          <button class="btn btn-primary" id="scan-this-armor" data-id="${armor.id}">Scan Armor</button>
          <button class="btn btn-ghost" id="compare-this-armor" data-id="${armor.id}">Add to Compare</button>
        </div>
      </div>
    `;

    modal.classList.add('open');
    modal.querySelector('.close-modal').onclick = () => modal.classList.remove('open');
    modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('open'); };

    modal.querySelector('#scan-this-armor')?.addEventListener('click', () => {
      modal.classList.remove('open');
      this.runScanner(armor);
    });

    modal.querySelector('#compare-this-armor')?.addEventListener('click', () => {
      const list = window.Storage.addCompare(armor.id);
      this.updateCompareBar(list);
      modal.classList.remove('open');
    });
  },

  runScanner(armor) {
    let overlay = document.getElementById('scanner-modal');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'scanner-modal';
      overlay.className = 'modal-overlay';
      document.body.appendChild(overlay);
    }

    overlay.innerHTML = `
      <div class="scanner-panel scanning">
        <div class="scan-line"></div>
        <div class="scanner-header">
          <h3>ARMOR SCANNER // ONLINE</h3>
          <button class="close-modal">✕</button>
        </div>
        <div style="text-align:center;padding:1.5rem 0">
          <div class="arc-reactor" style="width:100px;height:100px;margin:0 auto 1.5rem"></div>
          <p class="text-muted" style="font-family:var(--font-display);letter-spacing:0.15em;font-size:0.8rem">SCANNING ${armor.designation}...</p>
        </div>
        <div class="scan-result" id="scan-output" style="opacity:0.4">
          Awaiting data stream...
        </div>
      </div>
    `;

    overlay.classList.add('open');
    overlay.querySelector('.close-modal').onclick = () => overlay.classList.remove('open');
    overlay.onclick = (e) => { if (e.target === overlay) overlay.classList.remove('open'); };

    // Simulated progressive reveal
    const output = overlay.querySelector('#scan-output');
    const lines = [
      `<div><span class="highlight">DESIGNATION</span> · <span class="value">${armor.designation}</span></div>`,
      `<div style="margin-top:0.6rem"><span class="highlight">CLASS</span> · <span class="value">${armor.category} / ${armor.generation}</span></div>`,
      `<div style="margin-top:0.6rem"><span class="highlight">POWER CORE</span> · <span class="value">Arc Reactor compatible</span></div>`,
      `<div style="margin-top:0.6rem"><span class="highlight">WEAPONS ONLINE</span> · <span class="value">${(armor.weapons || []).slice(0, 3).join(', ')}</span></div>`,
      `<div style="margin-top:0.6rem"><span class="highlight">STATUS</span> · <span class="value" style="color:var(--blue)">SCAN COMPLETE</span></div>`
    ];

    let i = 0;
    output.innerHTML = '';
    output.style.opacity = '1';
    const interval = setInterval(() => {
      if (i >= lines.length) {
        clearInterval(interval);
        overlay.querySelector('.scanner-panel')?.classList.remove('scanning');
        return;
      }
      output.innerHTML += lines[i];
      i++;
    }, 450);
  },

  updateCompareBar(list) {
    let bar = document.getElementById('compare-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'compare-bar';
      bar.className = 'compare-bar';
      bar.innerHTML = `
        <div class="compare-inner container">
          <div class="compare-slots" id="compare-slots"></div>
          <div style="display:flex;gap:0.5rem">
            <button class="btn btn-primary" id="do-compare">Compare</button>
            <button class="btn btn-ghost" id="clear-compare">Clear</button>
          </div>
        </div>
      `;
      document.body.appendChild(bar);

      bar.querySelector('#clear-compare').onclick = () => {
        window.Storage.clearCompare();
        this.updateCompareBar([]);
      };

      bar.querySelector('#do-compare').onclick = () => {
        const ids = window.Storage.getCompare();
        if (ids.length < 2) {
          alert('Select two armors to compare.');
          return;
        }
        this.showCompare(ids);
      };
    }

    const slots = bar.querySelector('#compare-slots');
    const armors = window.HERO_DB?.ARMORS || [];
    slots.innerHTML = [0, 1].map(i => {
      const id = list[i];
      const a = armors.find(x => x.id === id);
      if (a) {
        return `<div class="compare-slot filled">${a.designation}</div>`;
      }
      return `<div class="compare-slot">Slot ${i + 1}</div>`;
    }).join('');

    bar.classList.toggle('visible', list.length > 0);
  },

  showCompare(ids) {
    const armors = window.HERO_DB?.ARMORS || [];
    const [a, b] = ids.map(id => armors.find(x => x.id === id)).filter(Boolean);
    if (!a || !b) return;

    let modal = document.getElementById('compare-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'compare-modal';
      modal.className = 'modal-overlay';
      document.body.appendChild(modal);
    }

    const row = (label, va, vb) => `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;padding:0.75rem 0;border-bottom:1px solid var(--glass-border)">
        <div><div class="text-muted" style="font-size:0.7rem;letter-spacing:0.1em">${label}</div><div>${va}</div></div>
        <div><div class="text-muted" style="font-size:0.7rem;letter-spacing:0.1em">${label}</div><div>${vb}</div></div>
      </div>
    `;

    modal.innerHTML = `
      <div class="scanner-panel" style="max-width:720px;max-height:90vh;overflow-y:auto">
        <div class="scanner-header">
          <h3>ARMOR COMPARISON</h3>
          <button class="close-modal">✕</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
          <div class="text-center"><div class="display" style="font-size:1.4rem;color:var(--red)">${a.designation}</div><div class="text-muted">${a.name}</div></div>
          <div class="text-center"><div class="display" style="font-size:1.4rem;color:var(--gold)">${b.designation}</div><div class="text-muted">${b.name}</div></div>
        </div>
        ${row('CATEGORY', a.category, b.category)}
        ${row('GENERATION', a.generation, b.generation)}
        ${row('YEAR', a.year || '—', b.year || '—')}
        ${row('WEAPONS', (a.weapons || []).join(', '), (b.weapons || []).join(', '))}
        ${row('KEY FEATURE', (a.specialFeatures || [])[0] || '—', (b.specialFeatures || [])[0] || '—')}
      </div>
    `;
    modal.classList.add('open');
    modal.querySelector('.close-modal').onclick = () => modal.classList.remove('open');
    modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('open'); };
  }
};

window.ArmorUI = ArmorUI;
EOF