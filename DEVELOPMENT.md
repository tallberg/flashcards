# 🛠️ Development Guide

Guide for developing and extending the SPA Baseplate application.

## Getting Started

### First-Time Setup

```bash
# Clone/extract the project
cd spa-baseplate

# Run setup script
chmod +x setup.sh
./setup.sh

# Or manually:
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
cp .env.example .env
```

### Start Development

```bash
# Terminal 1 - Start both backend and frontend
npm run dev

# Or separately:
# Terminal 1
npm run dev:server

# Terminal 2
npm run dev:client
```

**URLs:**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- API: http://localhost:5000/api

## Project Workflow

### 1. Creating a New Page

**File**: `client/src/pages/dashboard.js`

```javascript
import { createNav, createFooter } from '../components/layout.js';

export default function DashboardPage() {
  const page = document.createElement('page');

  const nav = createNav();
  const main = document.createElement('main');
  
  main.innerHTML = `
    <div class="page-container">
      <h1>Dashboard</h1>
      <div class="card">
        <p>Welcome to the dashboard!</p>
      </div>
    </div>
  `;

  const footer = createFooter();

  page.appendChild(nav);
  page.appendChild(main);
  page.appendChild(footer);

  return page;
}
```

**Register Route**: `client/src/router/router.js`

```javascript
import DashboardPage from '../pages/dashboard.js';

const routes = [
  { path: '/', component: HomePage },
  { path: '/about', component: AboutPage },
  { path: '/dashboard', component: DashboardPage },  // ← Add this
  { path: '/404', component: NotFoundPage },
];
```

**Add Navigation Link**: `client/src/components/layout.js`

```javascript
export function createNav() {
  const nav = document.createElement('nav');
  nav.innerHTML = `
    <div class="nav-container">
      <a href="/" class="logo">🚀 SPA</a>
      <ul class="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/dashboard">Dashboard</a></li>  {/* ← Add link */}
      </ul>
    </div>
  `;
  return nav;
}
```

### 2. Creating a New Component

**File**: `client/src/components/card.js`

```javascript
export function createCard(title, content) {
  const card = document.createElement('div');
  card.className = 'card';
  
  card.innerHTML = `
    <h2>${title}</h2>
    <p>${content}</p>
  `;
  
  return card;
}
```

**Using the Component**:

```javascript
import { createCard } from '../components/card.js';

export default function HomePage() {
  const page = document.createElement('page');
  const main = document.createElement('main');
  
  // Create card component
  const card = createCard('Welcome', 'Hello from SPA!');
  main.appendChild(card);
  
  page.appendChild(main);
  return page;
}
```

### 3. Adding an API Endpoint

**Backend**: `server/routes/api.js`

```javascript
// Get all posts
router.get('/posts', (req, res) => {
  const posts = [
    { id: 1, title: 'Post 1', content: 'Content 1' },
    { id: 2, title: 'Post 2', content: 'Content 2' },
  ];
  res.json(posts);
});

// Get single post
router.get('/posts/:id', (req, res) => {
  const { id } = req.params;
  const post = { id, title: `Post ${id}`, content: `Content ${id}` };
  res.json(post);
});

// Create post
router.post('/posts', (req, res) => {
  const { title, content } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content required' });
  }
  
  const post = { id: Date.now(), title, content };
  res.json(post);
});
```

**Frontend Usage**: `client/src/pages/posts.js`

```javascript
export default function PostsPage() {
  const page = document.createElement('page');
  const main = document.createElement('main');
  
  main.innerHTML = '<div class="page-container"><h1>Posts</h1><div id="posts">Loading...</div></div>';
  
  // Fetch posts
  fetch('/api/posts')
    .then(res => res.json())
    .then(posts => {
      const postsDiv = main.querySelector('#posts');
      postsDiv.innerHTML = posts.map(p => `
        <div class="card">
          <h2>${p.title}</h2>
          <p>${p.content}</p>
        </div>
      `).join('');
    })
    .catch(err => {
      main.querySelector('#posts').innerHTML = 'Error loading posts';
      console.error(err);
    });
  
  page.appendChild(main);
  return page;
}
```

### 4. Working with Forms

**Component**: `client/src/components/form.js`

```javascript
export function createForm(onSubmit) {
  const form = document.createElement('form');
  form.className = 'card';
  
  form.innerHTML = `
    <h2>Create Item</h2>
    <input type="text" id="title" placeholder="Title" required />
    <input type="text" id="content" placeholder="Content" required />
    <button type="submit" class="button">Submit</button>
  `;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = form.querySelector('#title').value;
    const content = form.querySelector('#content').value;
    
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        onSubmit(data);
        form.reset();
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Error submitting form: ' + error.message);
    }
  });
  
  return form;
}
```

### 5. State Management (Simple)

For simple state, use a module with getter/setter:

**File**: `client/src/store/store.js`

```javascript
let appState = {
  user: null,
  posts: [],
  loading: false,
};

export function getState() {
  return { ...appState };
}

export function updateState(updates) {
  appState = { ...appState, ...updates };
  // Notify all listeners
  notifyListeners();
}

const listeners = [];

export function subscribe(listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter(l => l !== listener);
  };
}

function notifyListeners() {
  listeners.forEach(l => l(appState));
}
```

**Usage**:

```javascript
import { getState, updateState, subscribe } from './store/store.js';

// Update state
updateState({ user: { name: 'John' } });

// Get state
const { user } = getState();

// Subscribe to changes
subscribe((newState) => {
  console.log('State changed:', newState);
});
```

## Common Tasks

### Styling Pages

Add CSS in `client/src/components/layout.js` global styles, or inline:

```javascript
main.innerHTML = `
  <style>
    .my-custom-class {
      color: #667eea;
      font-size: 2rem;
    }
  </style>
  <div class="my-custom-class">Styled content</div>
`;
```

Or create a CSS file and import:

```javascript
import '../styles/mypage.css';
```

### Error Handling

**Frontend**:

```javascript
fetch('/api/endpoint')
  .then(res => {
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return res.json();
  })
  .catch(error => {
    console.error('Error:', error);
    // Show user-friendly message
    showError('Failed to load data');
  });
```

**Backend**:

```javascript
router.get('/endpoint', (req, res) => {
  try {
    const data = processData();
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
```

### Working with Query Parameters

**Backend**:

```javascript
router.get('/search', (req, res) => {
  const { q, limit = 10 } = req.query;
  
  if (!q) {
    return res.status(400).json({ error: 'Query parameter required' });
  }
  
  const results = performSearch(q, limit);
  res.json(results);
});
```

**Frontend**:

```javascript
const query = 'javascript';
const limit = 20;

fetch(`/api/search?q=${encodeURIComponent(query)}&limit=${limit}`)
  .then(res => res.json())
  .then(data => console.log(data));
```

### Debugging

**Browser DevTools**:
- Open DevTools (F12)
- Console tab for errors
- Network tab to inspect API calls
- Application tab for Service Worker status

**Backend Logging**:

```javascript
console.log('Info message');
console.error('Error message');
console.warn('Warning message');
```

Enable debug logs:

```javascript
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', data);
}
```

## Code Style

### Follow These Conventions

✅ **Good**:
```javascript
// Descriptive names
function fetchUserPosts(userId) {
  return fetch(`/api/users/${userId}/posts`);
}

// Error handling
try {
  const data = await fetchData();
} catch (error) {
  console.error('Failed to fetch:', error);
}

// Comments for why, not what
// Cache posts for 5 minutes to reduce API calls
const ttl = 5 * 60 * 1000;
```

❌ **Avoid**:
```javascript
// Single letter names
function f(u) {
  return fetch(`/api/u/${u}/p`);
}

// No error handling
const data = await fetchData();

// Obvious comments
// Loop through array
for (let i = 0; i < arr.length; i++) {
}
```

### ESLint & Prettier

Run before committing:

```bash
npm run lint      # Find issues
npm run lint:fix  # Auto-fix issues
npm run format    # Format code
```

## Building & Deployment

### Local Production Build

```bash
npm run build
npm start
```

Visit http://localhost:5000

### Testing the Service Worker

1. Build the app: `npm run build`
2. Start: `npm start`
3. Open DevTools → Application → Service Workers
4. Go offline (DevTools → Network → Offline)
5. Reload page - should show cached content

### Deploying to Production

1. **Build**:
   ```bash
   npm run build
   ```

2. **Deploy `client/dist/` to static host** (Netlify, Vercel, S3, etc.)

3. **Deploy backend**:
   - Option 1: Heroku, Railway, Render (full stack)
   - Option 2: Separate backend server (AWS, DigitalOcean, etc.)

4. **Update env variables**:
   ```bash
   VITE_API_URL=https://api.production.com
   NODE_ENV=production
   ```

## Troubleshooting

### Issue: "Cannot find module" error

**Solution**: Install dependencies
```bash
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
```

### Issue: Port 5000 already in use

**Solution**: Kill the process
```bash
lsof -i :5000
kill -9 <PID>
```

Or change port in `.env`:
```bash
PORT=5001
```

### Issue: Service Worker not updating

**Solution**: 
1. Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
2. Clear site data: DevTools → Application → Clear storage
3. Unregister service worker temporarily

### Issue: API calls failing with CORS error

**Solution**: Check CORS setup in `server/server.js`
```javascript
app.use(cors({
  origin: 'http://localhost:5173',  // Your frontend URL
  credentials: true,
}));
```

### Issue: Frontend not seeing backend changes

**Solution**: 
1. Stop dev server: Ctrl+C
2. Clear cache: `rm -rf node_modules/.vite`
3. Restart: `npm run dev`

## Performance Tips

### Frontend

- Lazy load images
- Minimize bundle size
- Use Service Worker for offline
- Debounce frequent function calls

### Backend

- Enable gzip compression
- Add caching headers
- Use connection pooling
- Implement rate limiting

---

Happy coding! 🚀
