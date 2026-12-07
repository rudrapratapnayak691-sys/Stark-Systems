/**
 * HERO ARMORY — Search & Filter
 */

const Search = {
  normalize(str) {
    return (str || '').toLowerCase().trim();
  },

  searchArmors(query, filters = {}) {
    const q = this.normalize(query);
    let results = [...(window.HERO_DB?.ARMORS || [])];

    if (q) {
      results = results.filter(a => {
        const hay = [
          a.designation, a.name, a.fullName, a.category,
          a.generation, a.universe, a.technology, a.facts
        ].join(' ').toLowerCase();
        return hay.includes(q);
      });
    }

    if (filters.generation && filters.generation !== 'all') {
      results = results.filter(a => a.generation === filters.generation);
    }
    if (filters.category && filters.category !== 'all') {
      results = results.filter(a => a.category === filters.category);
    }

    if (filters.sort === 'designation') {
      results.sort((a, b) => a.designation.localeCompare(b.designation, undefined, { numeric: true }));
    } else if (filters.sort === 'year') {
      results.sort((a, b) => (a.year || 0) - (b.year || 0));
    }

    return results;
  },

  searchCharacters(query) {
    const q = this.normalize(query);
    let results = [...(window.HERO_DB?.CHARACTERS || [])];
    if (!q) return results;

    return results.filter(c => {
      const hay = [c.name, c.realName, c.universe, c.origin, ...(c.powers || [])].join(' ').toLowerCase();
      return hay.includes(q);
    });
  },

  suggestions(query, limit = 6) {
    const q = this.normalize(query);
    if (!q || q.length < 1) return [];

    const armors = (window.HERO_DB?.ARMORS || [])
      .filter(a => a.name.toLowerCase().includes(q) || a.designation.toLowerCase().includes(q))
      .slice(0, 4)
      .map(a => ({ type: 'armor', id: a.id, label: a.designation + ' — ' + a.name }));

    const chars = (window.HERO_DB?.CHARACTERS || [])
      .filter(c => c.name.toLowerCase().includes(q) || (c.realName || '').toLowerCase().includes(q))
      .slice(0, 3)
      .map(c => ({ type: 'character', id: c.id, label: c.name }));

    return [...armors, ...chars].slice(0, limit);
  }
};

window.Search = Search;
EOF