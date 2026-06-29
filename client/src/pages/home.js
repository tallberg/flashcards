import { createNav, createFooter } from '../components/layout.js';
import { createApiDemo } from '../components/api-demo.js';

export default function HomePage() {
  const page = document.createElement('page');

  const nav = createNav();
  const main = document.createElement('main');
  main.innerHTML = `
    <div class="page-container">
      <h1>Welcome to SPA Baseplate 🎉</h1>
      <div class="card">
        <h2>Production-Ready Single Page Application</h2>
        <p>
          This is a modern, scalable SPA built with Node.js/Express backend and Vite + Vanilla JS frontend.
        </p>
        <p>
          <strong>Features:</strong>
        </p>
        <ul style="margin-left: 2rem; margin-bottom: 1rem;">
          <li>⚡ Fast development with Vite hot module replacement</li>
          <li>🔄 Client-side routing without page reloads</li>
          <li>📱 Progressive Web App (PWA) with offline support</li>
          <li>🚀 Production-ready Express backend</li>
          <li>🎨 Modern, responsive UI</li>
          <li>🔌 RESTful API integration</li>
          <li>📦 ES modules throughout</li>
          <li>🧹 ESLint & Prettier configured</li>
        </ul>
      </div>
    </div>
  `;

  const apiDemo = createApiDemo();
  main.appendChild(apiDemo);

  const footer = createFooter();

  page.appendChild(nav);
  page.appendChild(main);
  page.appendChild(footer);

  return page;
}
