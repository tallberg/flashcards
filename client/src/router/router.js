import HomePage from '../pages/home.js';
import AboutPage from '../pages/about.js';
import NotFoundPage from '../pages/not-found.js';

const routes = [
  { path: '/', component: HomePage },
  { path: '/about', component: AboutPage },
  { path: '/404', component: NotFoundPage },
];

function matchRoute(path) {
  return routes.find((route) => route.path === path) || routes.find((route) => route.path === '/404');
}

export function setupRouter() {
  const app = document.getElementById('app');

  function render() {
    const path = window.location.pathname;
    const route = matchRoute(path);
    const component = route.component;

    // Clear app
    app.innerHTML = '';

    // Render component
    if (typeof component === 'function') {
      const element = component();
      app.appendChild(element);
    } else {
      app.appendChild(component);
    }

    // Scroll to top
    window.scrollTo(0, 0);
  }

  // Initial render
  render();

  // Handle navigation
  window.addEventListener('popstate', render);
  window.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('/')) {
      e.preventDefault();
      const href = e.target.getAttribute('href');
      window.history.pushState(null, '', href);
      render();
    }
  });

  // Handle initial page load if user navigates directly to a non-root path
  if (window.location.pathname !== '/' && !routes.some((r) => r.path === window.location.pathname)) {
    window.history.replaceState(null, '', '/404');
    render();
  }
}

export function navigate(path) {
  window.history.pushState(null, '', path);
  const event = new PopStateEvent('popstate');
  window.dispatchEvent(event);
}
