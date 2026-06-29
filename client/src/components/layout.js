export function setupLayout() {
  // Create and inject global styles
  const style = document.createElement('style');
  style.textContent = `
    nav {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    nav .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: bold;
      color: #667eea;
      text-decoration: none;
    }

    .nav-links {
      display: flex;
      gap: 2rem;
      list-style: none;
    }

    .nav-links a {
      color: #333;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s;
    }

    .nav-links a:hover {
      color: #667eea;
    }

    .nav-links a.active {
      color: #667eea;
      border-bottom: 2px solid #667eea;
      padding-bottom: 0.25rem;
    }

    main {
      min-height: calc(100vh - 70px);
      padding: 2rem;
    }

    page {
      display: block;
    }

    .page-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    h1 {
      margin-bottom: 1rem;
      color: white;
      font-size: 2.5rem;
    }

    h2 {
      margin: 1.5rem 0 1rem 0;
      color: #333;
    }

    p {
      line-height: 1.6;
      color: #555;
      margin-bottom: 1rem;
    }

    .button {
      display: inline-block;
      padding: 0.75rem 1.5rem;
      background: #667eea;
      color: white;
      text-decoration: none;
      border-radius: 0.5rem;
      border: none;
      cursor: pointer;
      font-size: 1rem;
      transition: background 0.3s;
    }

    .button:hover {
      background: #764ba2;
    }

    .card {
      background: white;
      border-radius: 0.5rem;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      margin-bottom: 1.5rem;
    }

    .api-demo {
      background: white;
      border-radius: 0.5rem;
      padding: 1.5rem;
      margin-top: 2rem;
    }

    .api-demo input,
    .api-demo textarea {
      width: 100%;
      padding: 0.75rem;
      margin-bottom: 1rem;
      border: 1px solid #ddd;
      border-radius: 0.25rem;
      font-family: monospace;
    }

    .api-demo button {
      margin-right: 1rem;
    }

    .response {
      background: #f5f5f5;
      border-left: 4px solid #667eea;
      padding: 1rem;
      margin-top: 1rem;
      border-radius: 0.25rem;
      font-family: monospace;
      white-space: pre-wrap;
      word-break: break-all;
      max-height: 300px;
      overflow-y: auto;
    }

    .loading {
      color: #999;
      font-style: italic;
    }

    .error {
      color: #e74c3c;
      background: #fadbd8;
      padding: 1rem;
      border-radius: 0.25rem;
      margin-top: 1rem;
    }

    footer {
      background: rgba(255, 255, 255, 0.95);
      padding: 2rem;
      text-align: center;
      color: #666;
      margin-top: 4rem;
      border-top: 1px solid #eee;
    }
  `;
  document.head.appendChild(style);
}

export function createNav() {
  const nav = document.createElement('nav');
  nav.innerHTML = `
    <div class="nav-container">
      <a href="/" class="logo">🚀 SPA</a>
      <ul class="nav-links">
        <li><a href="/" class="${window.location.pathname === '/' ? 'active' : ''}">Home</a></li>
        <li><a href="/about" class="${window.location.pathname === '/about' ? 'active' : ''}">About</a></li>
      </ul>
    </div>
  `;

  // Update active link on navigation
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.querySelectorAll('a').forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  return nav;
}

export function createFooter() {
  const footer = document.createElement('footer');
  footer.innerHTML = `
    <p>&copy; 2024 SPA Baseplate. Built with Express, Vite & PWA.</p>
  `;
  return footer;
}
