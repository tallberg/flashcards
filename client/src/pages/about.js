import { createNav, createFooter } from '../components/layout.js';

export default function AboutPage() {
  const page = document.createElement('page');

  const nav = createNav();
  const main = document.createElement('main');
  main.innerHTML = `
    <div class="page-container">
      <h1>About</h1>
      <div class="card">
        <h2>About This Project</h2>
        <p>
          SPA Baseplate is a modern, production-ready starter template for building Single Page Applications
          with a Node.js/Express backend and a Vanilla JavaScript frontend.
        </p>

        <h2>Architecture</h2>
        <p><strong>Backend:</strong> Express.js with ES modules, error handling, and RESTful APIs</p>
        <p><strong>Frontend:</strong> Vanilla JavaScript with Vite bundler, client-side routing, and PWA support</p>

        <h2>Tech Stack</h2>
        <ul style="margin-left: 2rem; margin-bottom: 1rem;">
          <li><strong>Backend:</strong> Node.js, Express, CORS, dotenv</li>
          <li><strong>Frontend:</strong> Vite, Vanilla JS, Service Workers</li>
          <li><strong>PWA:</strong> manifest.json, Service Worker, Offline fallback</li>
          <li><strong>Tooling:</strong> ESLint, Prettier, npm</li>
        </ul>

        <h2>Project Structure</h2>
        <pre style="background: #f5f5f5; padding: 1rem; border-radius: 0.25rem; overflow-x: auto;">
/server          - Express backend
  /middleware    - Express middleware
  /routes        - API routes
  server.js      - Main server file

/client          - Frontend application
  /src
    /pages       - Page components
    /components  - Reusable components
    /router      - Routing logic
  /public        - Static assets
  index.html     - HTML entry point
  vite.config.js - Vite configuration

/public          - Static files (manifest, icons, etc.)
        </pre>

        <h2>Getting Started</h2>
        <ol style="margin-left: 2rem; margin-bottom: 1rem;">
          <li>Install dependencies: <code style="background: #f0f0f0; padding: 0.2rem 0.4rem; border-radius: 0.2rem;">npm install</code></li>
          <li>Install client dependencies: <code style="background: #f0f0f0; padding: 0.2rem 0.4rem; border-radius: 0.2rem;">cd client && npm install</code></li>
          <li>Start development: <code style="background: #f0f0f0; padding: 0.2rem 0.4rem; border-radius: 0.2rem;">npm run dev</code></li>
          <li>Build for production: <code style="background: #f0f0f0; padding: 0.2rem 0.4rem; border-radius: 0.2rem;">npm run build</code></li>
        </ol>

        <h2>License</h2>
        <p>MIT License - Feel free to use this template for your projects!</p>
      </div>
    </div>
  `;

  const footer = createFooter();

  page.appendChild(nav);
  page.appendChild(main);
  page.appendChild(footer);

  return page;
}
