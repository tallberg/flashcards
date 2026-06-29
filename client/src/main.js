import { setupRouter } from './router/router.js';
import { setupLayout } from './components/layout.js';

// Initialize the app
async function init() {
  // Setup PWA service worker
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/service-worker.js');
      console.log('✓ Service Worker registered:', registration);
    } catch (error) {
      console.warn('⚠ Service Worker registration failed:', error);
    }
  }

  // Setup layout
  setupLayout();

  // Setup routing
  setupRouter();
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
