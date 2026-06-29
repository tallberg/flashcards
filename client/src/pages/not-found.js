import { createNav, createFooter } from '../components/layout.js';

export default function NotFoundPage() {
  const page = document.createElement('page');

  const nav = createNav();
  const main = document.createElement('main');
  main.innerHTML = `
    <div class="page-container">
      <h1>404 - Page Not Found</h1>
      <div class="card">
        <p>Sorry, the page you're looking for doesn't exist.</p>
        <a href="/" class="button">← Back to Home</a>
      </div>
    </div>
  `;

  const footer = createFooter();

  page.appendChild(nav);
  page.appendChild(main);
  page.appendChild(footer);

  return page;
}
