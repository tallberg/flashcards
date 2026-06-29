# 🚀 Quick Start Guide

Get the SPA Baseplate up and running in minutes.

## ⚡ 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
```

### 2. Create Environment File
```bash
cp .env.example .env
```

### 3. Start Development
```bash
npm run dev
```

**That's it!** Your app is running:
- 🌐 Frontend: http://localhost:5173
- 🔌 Backend: http://localhost:5000
- 📡 API: http://localhost:5000/api

## 📂 Project Layout

```
spa-baseplate/
├── server/              Backend (Express)
├── client/              Frontend (Vite)
│   └── src/
│       ├── pages/      Page components
│       ├── components/ Reusable components
│       └── router/     Client-side routing
├── public/             Static assets
├── .env                Environment variables
└── README.md           Main documentation
```

## 📚 Documentation Files

- **[README.md](./README.md)** - Full project overview
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System design & internals
- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - How to extend & develop

## 🎯 Next Steps

### Try It Out
1. Navigate to http://localhost:5173
2. Click the links to test client-side routing
3. Try the API demo on the homepage

### Make Your First Change

**Edit the homepage** (`client/src/pages/home.js`):
```javascript
export default function HomePage() {
  const main = document.createElement('main');
  main.innerHTML = '<h1>Your Custom App!</h1>';
  return main;
}
```

Save and see the changes instantly (hot reload)!

### Create a New Page

1. Create `client/src/pages/mypage.js`:
```javascript
export default function MyPage() {
  const page = document.createElement('page');
  page.innerHTML = '<h1>My New Page</h1>';
  return page;
}
```

2. Add to routes in `client/src/router/router.js`:
```javascript
import MyPage from '../pages/mypage.js';

const routes = [
  { path: '/', component: HomePage },
  { path: '/mypage', component: MyPage },  // ← Add this
];
```

3. Add nav link in `client/src/components/layout.js`

### Add an API Endpoint

1. Edit `server/routes/api.js`:
```javascript
router.get('/myendpoint', (req, res) => {
  res.json({ message: 'Hello from my endpoint!' });
});
```

2. Call from frontend:
```javascript
fetch('/api/myendpoint')
  .then(r => r.json())
  .then(data => console.log(data));
```

## 🛠️ Useful Commands

### Development
```bash
npm run dev              # Start both server & client
npm run dev:server      # Backend only
npm run dev:client      # Frontend only
```

### Production
```bash
npm run build           # Build for production
npm start              # Start production server
npm run preview        # Build + preview
```

### Code Quality
```bash
npm run lint           # Check code style
npm run lint:fix       # Auto-fix issues
npm run format         # Format with Prettier
```

## 🌐 Deployment

### Local Production Testing
```bash
npm run build
npm start
# Visit http://localhost:5000
```

### Deploy to Cloud

**Option 1: Full-stack (Heroku, Railway, Render)**
```bash
git push heroku main
```

**Option 2: Separate services**
- Frontend: Deploy `client/dist/` to Netlify/Vercel
- Backend: Deploy to Heroku/Railway/AWS

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
VITE_API_URL=https://your-api-domain.com
```

## 📱 PWA Features

The app is installable as a Progressive Web App!

### Install:
1. Open in modern browser
2. Click "Install" button
3. Launch from home screen

### Features:
- Works offline (cached pages)
- Fast loading (Service Worker)
- Native app feel

## 📖 File Reference

### Key Files to Edit

**Frontend**:
- `client/src/pages/*.js` - Add page components
- `client/src/components/*.js` - Reusable components
- `client/src/router/router.js` - Add routes
- `client/index.html` - HTML structure

**Backend**:
- `server/server.js` - Main server config
- `server/routes/api.js` - API endpoints
- `server/middleware/errorHandler.js` - Error handling

**Config**:
- `.env` - Environment variables
- `.eslintrc.json` - Linting rules
- `.prettierrc` - Formatting rules

## 🐛 Troubleshooting

### Port Already in Use
```bash
# macOS/Linux
lsof -i :5000
kill -9 <PID>

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Dependencies Won't Install
```bash
rm -rf node_modules package-lock.json
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
```

### Service Worker Not Updating
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear site data in DevTools
- Unregister service worker temporarily

### API Calls Failing
1. Check backend is running on port 5000
2. Verify CORS settings in `server/server.js`
3. Check `client/vite.config.js` proxy configuration

## 💡 Tips

✅ **Use the API demo** on the homepage to test endpoints

✅ **Hot reload works** - Edit files and see changes instantly

✅ **DevTools Network tab** - Inspect API calls

✅ **DevTools Application tab** - Check Service Worker status

✅ **Run linter regularly** - `npm run lint:fix`

## 🔗 Resources

- [Express Docs](https://expressjs.com/)
- [Vite Guide](https://vitejs.dev/)
- [Web Components](https://developer.mozilla.org/en-US/docs/Web/Web_Components)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [PWA Guide](https://web.dev/pwa-checklist/)

## ❓ Questions?

1. Read the full [README.md](./README.md)
2. Check [ARCHITECTURE.md](./ARCHITECTURE.md) for design
3. See [DEVELOPMENT.md](./DEVELOPMENT.md) for examples

---

**Ready?** Run `npm run dev` and start building! 🚀
