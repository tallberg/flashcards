# 🚀 SPA Baseplate

A modern, production-ready Single Page Application (SPA) starter template built with:
- **Backend**: Node.js + Express
- **Frontend**: Vanilla JavaScript + Vite
- **PWA**: Service Workers, manifest.json, offline support
- **Tooling**: ESLint, Prettier, ES modules

## ✨ Features

✅ **Full-Stack SPA Setup** - Express backend + Vite frontend  
✅ **Client-Side Routing** - Fast navigation without page reloads  
✅ **Progressive Web App** - Installable, works offline  
✅ **Service Workers** - Network-first caching strategy  
✅ **API Integration** - Example endpoints with error handling  
✅ **Development Mode** - Hot reload for both frontend and backend  
✅ **Production Ready** - Optimized build configuration  
✅ **ES Modules** - Modern JavaScript throughout  
✅ **Environment Config** - .env support for different environments  
✅ **Code Quality** - ESLint & Prettier configured  

## 📁 Project Structure

```
spa-baseplate/
├── server/                 # Express backend
│   ├── middleware/        # Express middleware
│   │   └── errorHandler.js
│   ├── routes/            # API routes
│   │   └── api.js
│   ├── package.json
│   └── server.js          # Main server file
├── client/                # Vite + Vanilla JS frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   │   ├── home.js
│   │   │   ├── about.js
│   │   │   └── not-found.js
│   │   ├── components/    # Reusable components
│   │   │   ├── layout.js
│   │   │   └── api-demo.js
│   │   ├── router/        # Routing logic
│   │   │   └── router.js
│   │   └── main.js        # Frontend entry point
│   ├── public/            # Static files
│   │   ├── service-worker.js
│   │   └── offline.html
│   ├── index.html         # HTML entry point
│   ├── vite.config.js
│   └── package.json
├── public/                # Shared static assets
│   └── manifest.json      # PWA manifest
├── .env.example           # Environment variables template
├── .eslintrc.json         # ESLint configuration
├── .prettierrc             # Prettier configuration
├── .gitignore
├── package.json           # Root package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone/Extract the project**
   ```bash
   cd spa-baseplate
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Install server dependencies**
   ```bash
   cd server && npm install && cd ..
   ```

4. **Install client dependencies**
   ```bash
   cd client && npm install && cd ..
   ```

5. **Create .env file** (copy from .env.example)
   ```bash
   cp .env.example .env
   ```

### Development

Start both backend and frontend with hot reload:

```bash
npm run dev
```

This runs:
- **Backend**: http://localhost:5000 (with `--watch` for auto-restart)
- **Frontend**: http://localhost:5173 (Vite dev server)

The frontend dev server proxies `/api` requests to the backend.

### Build for Production

```bash
npm run build
```

Builds:
- Client: Optimized production build in `client/dist/`
- Server: No build needed (ES modules)

### Production Start

```bash
npm start
```

Serves the production-built frontend through the Express backend on `http://localhost:5000`

## 📦 Available Scripts

### Root Level
```bash
npm run dev              # Start dev mode (backend + frontend)
npm run dev:server      # Start only backend
npm run dev:client      # Start only frontend
npm run build           # Build for production
npm run start           # Run production server
npm run preview         # Build and preview production
npm run lint            # Run ESLint
npm run lint:fix        # Fix ESLint issues
npm run format          # Format with Prettier
```

### Backend (server/)
```bash
npm run dev    # Start with watch mode
npm test       # Run tests (if configured)
```

### Frontend (client/)
```bash
npm run dev       # Start Vite dev server
npm run build     # Build for production
npm run preview   # Preview production build
```

## 🌐 API Endpoints

### Example Endpoints (in `server/routes/api.js`)

- **GET `/api/hello?name=World`** - Returns a greeting
  ```bash
  curl http://localhost:5000/api/hello?name=John
  ```

- **POST `/api/message`** - Echo and process text
  ```bash
  curl -X POST http://localhost:5000/api/message \
    -H "Content-Type: application/json" \
    -d '{"text":"Hello"}'
  ```

- **GET `/api/user/:id`** - Get user info
  ```bash
  curl http://localhost:5000/api/user/123
  ```

- **GET `/health`** - Health check
  ```bash
  curl http://localhost:5000/health
  ```

## 📱 PWA Features

The app is installable as a Progressive Web App:

### Installation
1. Open the app in a modern browser (Chrome, Edge, Firefox, Safari 16+)
2. Click the "Install" button in the address bar (or use app menu)
3. The app will be installed on your home screen

### Features
- **Manifest**: `public/manifest.json` defines app metadata
- **Service Worker**: `client/public/service-worker.js` handles caching
- **Offline Support**: Offline fallback page at `offline.html`
- **Installability**: Meets PWA criteria for mobile/desktop installation

### Caching Strategy
- **Network First**: Tries network, falls back to cache
- **Offline Fallback**: Shows offline page when disconnected
- **Background Sync**: Service worker keeps cache fresh

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root:

```env
# Server
NODE_ENV=development
PORT=5000
HOST=localhost

# Client
VITE_API_URL=http://localhost:5000
```

In production, set:
```env
NODE_ENV=production
PORT=5000
```

### ESLint

Configuration in `.eslintrc.json`:
- ES2021+ syntax
- Recommends against `console.log()` (warn)
- Enforces no unused variables
- Enforces semicolons and single quotes

Run:
```bash
npm run lint
npm run lint:fix
```

### Prettier

Configuration in `.prettierrc`:
- 2-space indentation
- Single quotes
- Semicolons
- 100 character line width

Run:
```bash
npm run format
```

## 🛣️ Routing

The frontend uses **client-side routing** with no page reloads:

```javascript
// Navigate programmatically
import { navigate } from './router/router.js';
navigate('/about');
```

Routes are defined in `client/src/router/router.js`:
```javascript
const routes = [
  { path: '/', component: HomePage },
  { path: '/about', component: AboutPage },
  { path: '/404', component: NotFoundPage },
];
```

## 🎨 Component Structure

### Pages
Located in `client/src/pages/`:
- Represent full views/screens
- Include layout (nav, footer)
- Handle page-specific logic

### Components
Located in `client/src/components/`:
- Reusable UI pieces
- Stateless or minimal state
- Can be used across pages

### Example Page
```javascript
import { createNav, createFooter } from '../components/layout.js';

export default function HomePage() {
  const page = document.createElement('page');
  const nav = createNav();
  const main = document.createElement('main');
  
  main.innerHTML = `<h1>Welcome</h1>`;
  
  const footer = createFooter();
  
  page.appendChild(nav);
  page.appendChild(main);
  page.appendChild(footer);
  
  return page;
}
```

## 🧹 Code Quality

### Run All Quality Checks
```bash
npm run lint
npm run format
```

### Pre-commit Hook (Optional)

Create `.git/hooks/pre-commit`:
```bash
#!/bin/bash
npm run lint:fix && npm run format
```

## 📚 Backend Architecture

### Server Setup (`server/server.js`)
- Express app initialization
- CORS middleware
- Static file serving (production)
- Error handling middleware
- SPA fallback routing

### API Routes (`server/routes/api.js`)
- Express router with example endpoints
- Proper HTTP methods (GET, POST, etc.)
- Error handling for each route
- JSON responses

### Middleware (`server/middleware/`)
- Error handler with environment-aware logging
- Easily extensible for auth, validation, etc.

### Example: Adding a New Route
```javascript
// In server/routes/api.js
router.get('/todos', (req, res) => {
  // Your logic here
  res.json({ todos: [] });
});
```

## 🚀 Deployment

### Environment-Specific Config
- Development: Full logging, source maps
- Production: Minified, optimized

### Build Process
```bash
npm run build
```

Creates:
- `client/dist/` - Optimized frontend bundle
- Server uses ES modules (no compilation needed)

### Serve Production Build Locally
```bash
npm run preview
```

### Deploy to Production
1. Build: `npm run build`
2. Install production dependencies: `npm install --production`
3. Set `NODE_ENV=production`
4. Run: `npm start`
5. Access on configured PORT (default: 5000)

### Cloud Deployment Examples

**Heroku:**
```bash
git push heroku main
```

**Vercel/Netlify:**
- Frontend: Deploy `client/dist/` as static site
- Backend: Deploy as serverless function or separate service

**Docker:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

## 📖 Best Practices

✅ **Frontend**
- Components are functions returning DOM elements
- No external UI frameworks (vanilla JS)
- Fetch API for client-server communication
- Service workers for offline support

✅ **Backend**
- Express routes organized by concern
- Error handling on every route
- Environment-based configuration
- CORS for security

✅ **Code Quality**
- ESLint for code style consistency
- Prettier for formatting
- Meaningful variable/function names
- Comments for complex logic

✅ **Performance**
- Lazy loading components as needed
- Service worker caching
- Production builds minified
- Static files served efficiently

## 🐛 Troubleshooting

### `npm install` fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Frontend not connecting to backend
- Ensure backend is running on `http://localhost:5000`
- Check Vite proxy config in `client/vite.config.js`
- Check CORS settings in `server/server.js`

### Service Worker not updating
- Hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
- Clear site data: DevTools → Application → Clear storage

### Port already in use
```bash
# Change PORT in .env or kill process
lsof -i :5000
kill -9 <PID>
```

## 📝 License

MIT - Feel free to use this template for your projects!

## 🤝 Contributing

This is a baseplate template. Feel free to:
- Add more API endpoints
- Create additional pages/components
- Integrate with databases
- Add authentication
- Implement state management

## 📚 Resources

- [Express.js Docs](https://expressjs.com/)
- [Vite Documentation](https://vitejs.dev/)
- [Web Components](https://developer.mozilla.org/en-US/docs/Web/Web_Components)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [PWA Checklist](https://web.dev/pwa-checklist/)

---

**Built with ❤️ for modern web development**