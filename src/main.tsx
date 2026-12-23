import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { LanguageProvider } from './context/LanguageContext';
import { preloadRouteForLocation } from './routes';
import { getAssetUrl } from './utils/assetPath';
import './index.css';

// PWA Service Worker Registration
// Registers sw.js relative to the app base path so offline caching works
// both at the root domain and under the GitHub Pages sub-path.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const swUrl = new URL(getAssetUrl('sw.js'), window.location.origin);
    const scope = new URL('./', swUrl).pathname;

    navigator.serviceWorker
      .register(swUrl.href, { scope })
      .then((registration) => {
        registration.onupdatefound = () => {
          const installingWorker = registration.installing;
          if (!installingWorker) return;
          installingWorker.onstatechange = () => {
            if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New version cached; activate on next load to avoid mid-session changes.
              installingWorker.postMessage({ type: 'SKIP_WAITING' });
            }
          };
        };
      })
      .catch((err) => {
        console.warn('SW registration failed:', err);
      });
  });
}

const rootElement = document.getElementById('root')!;

// Determine basename for custom domain root (https://warraichgoods.eu.cc)
// or legacy GitHub Pages repository subpath if accessed directly.
const getRouterBasename = (): string => {
  if (typeof window !== 'undefined') {
    return window.location.pathname.startsWith('/Warraichgoodstransportcompany')
      ? '/Warraichgoodstransportcompany'
      : '';
  }
  return '';
};

async function mountApp() {
  if (typeof window !== 'undefined') {
    await preloadRouteForLocation(window.location.pathname, window.location.search);
  }

  const app = (
    <StrictMode>
      <BrowserRouter basename={getRouterBasename()}>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </BrowserRouter>
    </StrictMode>
  );

  // If pre-rendered content exists inside #root, hydrate it safely to preserve HTML and attach event listeners;
  // if hydration encounters any unexpected mismatch, cleanly fall back to createRoot.
  if (rootElement.hasChildNodes()) {
    try {
      hydrateRoot(rootElement, app, {
        onRecoverableError(error) {
          console.warn('Hydration recoverable warning:', error);
        }
      });
    } catch (err) {
      console.warn('Hydration fallback to client render:', err);
      createRoot(rootElement).render(app);
    }
  } else {
    createRoot(rootElement).render(app);
  }
}

mountApp();
