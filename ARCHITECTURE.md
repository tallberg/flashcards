# 🏗️ Architecture Guide

This document explains the architecture and design decisions of the SPA Baseplate.

## System Overview

```
┌─────────────────────────────────────────────────────────┐
│                   Browser (Frontend)                    │
│                                                         │
│  ┌────────────────────────────────────────────────┐   │
│  │          Vanilla JS + Web Components          │   │
│  │                                               │   │
│  │  Pages    Components    Router    Service    │   │
│  │  (HTML)   (DOM)         (SPA)     Worker     │   │
│  └──────────────────────────┬────────────────────┘   │
│                             │                        │
│                    Fetch API (JSON)                  │
└─────────────────────────────┼────────────────────────┘
                              │
                    /api/* routes
                              │
┌─────────────────────────────▼────────────────────────┐
│             Node.js + Express (Backend)             │
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │              Express Server                  │  │
│  │                                              │  │
│  │  Routes  Middleware  Error Handling  CORS   │  │
│  │  (/api)  (logging)   (centralized)         │  │
│  └──────────────────────────────────────────────┘  │
│                                                     │
│  Environment: development | production             │
│  Port: 5000 (default)                              │
└─────────────────────────────────────────────────────┘
```

## Frontend Architecture

### Vanilla JS Approach (No Framework)

**Why?**
- Zero dependencies (except build tool)
- Full control over DOM
- Fast runtime performance
- Educational value

**Trade-offs:**
- More boilerplate than React/Vue
- Manual DOM updates
- Simple state management

### Component Model

Components are **functions that return DOM elements**:

```javascript
export function MyComponent() {
  const element = document.createElement('div');
  element.innerHTML = '<h1>Hello</h1>';
  
  element.addEventListener('click', () => {
    console.log('clicked');
  });
  
  return element;
}
```

**Benefits:**
- Composable
- Testable
- No JSX needed
- Works with vanilla DOM APIs

### Client-Side Routing

The router in `src/router/router.js`:

1. **Route Definition**
   ```javascript
   const routes = [
     { path: '/', component: HomePage },
     { path: '/about', component: AboutPage },
   ];
   ```

2. **Route Matching**
   - Matches `window.location.pathname` to route
   - No external library needed

3. **Navigation**
   - Uses `history.pushState()` for URL change without reload
   - Listens to `popstate` for back button
   - Intercepts `<a>` clicks to navigate internally

4. **Component Rendering**
   ```javascript
   const route = matchRoute(path);
   const component = route.component();
   app.innerHTML = '';
   app.appendChild(component);
   ```

### Service Worker & PWA

**Service Worker** (`client/public/service-worker.js`):

1. **Installation**: Pre-caches essential assets
2. **Network First Strategy**: 
   - Try network first
   - Fall back to cache if offline
   - Cache responses for future use
3. **Offline Fallback**: Shows `/offline.html` if disconnected
4. **Cache Invalidation**: Deletes old cache versions on activation

**Manifest** (`public/manifest.json`):
- Defines app name, icons, theme colors
- Enables installation on home screen
- Sets display mode (standalone, fullscreen, etc.)

## Backend Architecture

### Express Server Setup

**Server Initialization** (`server/server.js`):

1. **Middleware Stack**
   ```javascript
   app.use(cors());                    // CORS support
   app.use(express.json());            // JSON parsing
   app.use(express.urlencoded());      // Form parsing
   ```

2. **Routes**
   ```javascript
   app.use('/api', apiRoutes);         // API endpoints
   ```

3. **Static Files** (Production)
   ```javascript
   app.use(express.static(staticPath)); // Serve built frontend
   ```

4. **SPA Fallback**
   ```javascript
   app.get('*', (req, res) => {
     res.sendFile(staticPath + '/index.html');
   });
   ```

### Error Handling

**Centralized Error Handler** (`middleware/errorHandler.js`):

```javascript
app.use(errorHandler); // Last middleware

function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json({ error: message });
}
```

**Benefits:**
- Consistent error responses
- Environment-aware logging
- Stack traces in development only

### API Routes

**Route Organization** (`routes/api.js`):

```javascript
router.get('/endpoint', (req, res) => {
  // Validate input
  if (!validation) return res.status(400).json({ error: '...' });
  
  // Process
  const result = processData();
  
  // Return
  res.json(result);
});
```

**Pattern:**
1. Validate request
2. Process data
3. Return JSON response
4. Let error handler catch issues

## Data Flow

### Page Navigation Flow

```
User clicks link
    ↓
Router intercepts click (event listener)
    ↓
Call navigate('/path')
    ↓
Update URL (history.pushState)
    ↓
Dispatch popstate event
    ↓
Find matching route component
    ↓
Render component to DOM
    ↓
Page displays (no reload)
```

### API Call Flow

```
Component needs data
    ↓
Call fetch('/api/endpoint')
    ↓
Vite proxy routes to backend
    ↓
Express route handler processes
    ↓
Return JSON response
    ↓
Component updates DOM with data
```

### Offline Flow

```
User is offline
    ↓
Fetch fails (network error)
    ↓
Service Worker catches request
    ↓
Check cache
    ↓
If cached: return cached response
    ↓
If not cached: return offline.html
```

## Development Workflow

### Hot Reload Setup

**Frontend** (Vite):
- Watches source files
- Hot Module Replacement (HMR)
- Instant updates without full reload

**Backend** (Node --watch):
- Watches source files
- Restart on changes
- Full server restart

**Proxy Configuration**:
- `/api` requests → `http://localhost:5000`
- Frontend on 5173 → Backend on 5000
- Development seamless

### Build Process

```
npm run build
    ↓
Vite bundles frontend
    ├─ Minification
    ├─ Tree shaking
    └─ Code splitting
    ↓
Output: client/dist/
    ├─ index.html
    ├─ main.js (bundled)
    ├─ service-worker.js
    └─ manifest.json
    ↓
Express serves client/dist in production
```

## Production Deployment

### Structure

```
Production
  ├─ client/dist/        (Frontend build)
  ├─ server/             (Backend source)
  ├─ public/             (Static assets)
  └─ package.json
```

### Environment Variables

**Development (.env)**
```
NODE_ENV=development
PORT=5000
VITE_API_URL=http://localhost:5000
```

**Production (.env)**
```
NODE_ENV=production
PORT=5000
```

**No secrets in code** - Use:
- `.env` files (git ignored)
- Environment variables (CI/CD)
- Secret management (HashiCorp Vault, AWS Secrets, etc.)

## File Organization

### Frontend (`client/`)

```
client/
├── index.html              # Entry HTML
├── vite.config.js          # Vite config
├── package.json            # Frontend dependencies
├── public/                 # Static files (served as-is)
│   ├── service-worker.js   # PWA service worker
│   └── offline.html        # Offline fallback
└── src/
    ├── main.js             # App initialization
    ├── pages/              # Full page components
    │   ├── home.js
    │   ├── about.js
    │   └── not-found.js
    ├── components/         # Reusable components
    │   ├── layout.js       # Nav, footer, global styles
    │   └── api-demo.js     # API testing component
    └── router/
        └── router.js       # Routing logic
```

### Backend (`server/`)

```
server/
├── server.js               # Main entry point
├── package.json            # Backend dependencies
├── middleware/
│   └── errorHandler.js     # Error handling
└── routes/
    └── api.js              # API endpoints
```

### Root (`/`)

```
root/
├── public/                 # Static assets (served in production)
│   ├── manifest.json       # PWA manifest
│   └── offline.html        # Offline page
├── .env                    # Environment variables (git ignored)
├── .env.example            # Template for .env
├── .eslintrc.json          # Linting rules
├── .prettierrc              # Formatting rules
└── package.json            # Root npm scripts
```

## Extensibility

### Adding a New Page

1. Create `client/src/pages/mypage.js`
2. Import in `client/src/router/router.js`
3. Add route: `{ path: '/mypage', component: MyPage }`

### Adding an API Endpoint

1. Add to `server/routes/api.js`
2. Call from frontend: `fetch('/api/endpoint')`

### Adding Middleware

1. Create in `server/middleware/myware.js`
2. Use in `server/server.js`: `app.use(myMiddleware)`

### Adding a Component

1. Create in `client/src/components/mycomponent.js`
2. Export a function returning DOM
3. Import and use in pages

## Performance Considerations

### Frontend

- **Code Splitting**: Vite handles automatically
- **Lazy Loading**: Load components on demand
- **Caching**: Service Worker caches assets
- **Minification**: Production build minifies

### Backend

- **CORS**: Only allow needed origins
- **Compression**: Enable gzip compression
- **Caching Headers**: Set Cache-Control headers
- **Monitoring**: Log request times

## Security

### Frontend

- **XSS Prevention**: Sanitize user input
- **CSRF Protection**: Use tokens if state-changing
- **Subresource Integrity**: Verify script sources

### Backend

- **CORS**: Restrict origins
- **Rate Limiting**: Prevent abuse
- **Input Validation**: Validate all inputs
- **Error Messages**: Don't expose stack traces in production
- **HTTPS**: Enforce in production

## Testing Strategy

### Frontend

- Test routing navigation
- Test component rendering
- Mock API calls
- Test service worker offline behavior

### Backend

- Test API endpoints
- Test error handling
- Test middleware
- Test with various inputs

## Future Enhancements

### Possible additions (not included in baseplate)

- **State Management**: Redux, MobX (if complexity grows)
- **UI Framework**: React, Vue (if component library needed)
- **Database**: MongoDB, PostgreSQL
- **Authentication**: JWT, OAuth
- **Real-time**: WebSockets, Socket.io
- **Testing**: Jest, Vitest
- **CI/CD**: GitHub Actions, GitLab CI
- **Containerization**: Docker
- **Type Safety**: TypeScript

---

For implementation questions, see the main README.md
