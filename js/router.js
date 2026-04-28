/* ============================================
   ROUTER - SPA Hash Router
   ============================================ */

const Router = {
  routes: {},
  currentRoute: null,

  register(path, handler) {
    this.routes[path] = handler;
  },

  navigate(path) {
    window.location.hash = path;
  },

  getParams() {
    const hash = window.location.hash.slice(1);
    const parts = hash.split('/');
    return parts;
  },

  init() {
    window.addEventListener('hashchange', () => this.resolve());
    window.addEventListener('load', () => this.resolve());
    if (!window.location.hash) {
      window.location.hash = '#/';
    }
  },

  resolve() {
    const hash = window.location.hash.slice(1) || '/';
    const parts = hash.split('/').filter(Boolean);
    
    // Try exact match first
    if (this.routes[hash]) {
      this.currentRoute = hash;
      this.routes[hash]();
      this.onRouteChange();
      return;
    }

    // Try pattern match (e.g., /rooms/1)
    for (const [pattern, handler] of Object.entries(this.routes)) {
      const patternParts = pattern.split('/').filter(Boolean);
      if (patternParts.length === parts.length) {
        const params = {};
        let match = true;
        for (let i = 0; i < patternParts.length; i++) {
          if (patternParts[i].startsWith(':')) {
            params[patternParts[i].slice(1)] = parts[i];
          } else if (patternParts[i] !== parts[i]) {
            match = false;
            break;
          }
        }
        if (match) {
          this.currentRoute = pattern;
          handler(params);
          this.onRouteChange();
          return;
        }
      }
    }

    // 404 fallback
    if (this.routes['/']) {
      this.routes['/']();
      this.onRouteChange();
    }
  },

  onRouteChange() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    UI.updateNavbar();
    UI.updateActiveLink();
  }
};
