// src/utils/Router.js
export class Router {
  constructor() {
    this.routes = new Map();
    this.defaultRoute = '';
    this.mainContent = document.getElementById('main-content');
  }

  addRoute(name, handler) {
    this.routes.set(name, handler);
  }

  setDefaultRoute(name) {
    this.defaultRoute = name;
  }

  init() {
    window.addEventListener('hashchange', () => this.resolve());
    if (!window.location.hash) {
      window.location.hash = `#/${this.defaultRoute}`;
    }
    this.resolve();
  }

  resolve() {
    const hash = window.location.hash.slice(2) || this.defaultRoute;
    const [routeName, ...params] = hash.split('/');
    const queryParams = {};
    if (window.location.hash.includes('?')) {
      const queryString = window.location.hash.split('?')[1];
      queryString.split('&').forEach(pair => {
        const [key, val] = pair.split('=');
        queryParams[key] = val;
      });
    }
    const handler = this.routes.get(routeName);
    if (handler) {
      this.mainContent.innerHTML = '';
      handler(queryParams);
    } else {
      this.navigate(this.defaultRoute);
    }
  }

  static navigate(route) {
    window.location.hash = `#/${route}`;
  }
}