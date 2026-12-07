/**
 * HERO ARMORY — LocalStorage helpers
 */

const Storage = {
  KEYS: {
    FAVORITES: 'ha_favorites',
    RECENT: 'ha_recent',
    COMPARE: 'ha_compare',
    PREFS: 'ha_prefs'
  },

  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage write failed', e);
    }
  },

  // Favorites
  getFavorites() {
    return this.get(this.KEYS.FAVORITES, []);
  },

  toggleFavorite(id) {
    let favs = this.getFavorites();
    if (favs.includes(id)) {
      favs = favs.filter(f => f !== id);
    } else {
      favs.push(id);
    }
    this.set(this.KEYS.FAVORITES, favs);
    return favs.includes(id);
  },

  isFavorite(id) {
    return this.getFavorites().includes(id);
  },

  // Recently viewed
  addRecent(id) {
    let recent = this.get(this.KEYS.RECENT, []);
    recent = recent.filter(r => r !== id);
    recent.unshift(id);
    if (recent.length > 12) recent = recent.slice(0, 12);
    this.set(this.KEYS.RECENT, recent);
  },

  getRecent() {
    return this.get(this.KEYS.RECENT, []);
  },

  // Compare slots (max 2)
  getCompare() {
    return this.get(this.KEYS.COMPARE, []);
  },

  addCompare(id) {
    let list = this.getCompare();
    if (list.includes(id)) return list;
    if (list.length >= 2) list.shift();
    list.push(id);
    this.set(this.KEYS.COMPARE, list);
    return list;
  },

  clearCompare() {
    this.set(this.KEYS.COMPARE, []);
  },

  removeCompare(id) {
    let list = this.getCompare().filter(i => i !== id);
    this.set(this.KEYS.COMPARE, list);
    return list;
  }
};

window.Storage = Storage;
EOF