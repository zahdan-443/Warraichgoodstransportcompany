import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { LanguageProvider } from './context/LanguageContext';
import { preloadRouteForLocation } from './routes';
import { getAssetUrl } from './utils/assetPath';
import './index.css';

// PWA Service Worker Registration
// Only register in production builds for real interactive browsers so:
// 1. Dev server Vite dep bundles are never cached across restarts.
// 2. Crawlers (e.g. Googlebot WRS) that block SWs do not emit console rejection warnings.
const isAutomatedCrawler = (): boolean => {
  if (typeof navigator === 'undefined') return true;
  if (navigator.webdriver) return true;
  const ua = (navigator.userAgent || '').toLowerCase();
  return /googlebot|adsbot|mediapartners-google|apis-google|bingbot|yandex|baiduspider|duckduckbot|slurp|applebot|headlesschrome|lighthouse|pagespeed|ptst|gtmetrix|facebookexternalhit|whatsapp|twitterbot|linkedinbot|telegrambot/.test(
    ua
  );
};

if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    if (!isAutomatedCrawler()) {
      window.addEventListener('load', () => {
        try {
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
                    installingWorker.postMessage({ type: 'SKIP_WAITING' });
                  }
                };
              };
            })
            .catch(() => {
              // Restricted browser/crawler contexts reject service workers; fail silently.
            });
        } catch {
          // Ignore invalid URL or security-restricted registration contexts.
        }
      });
    }
  } else {
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      registrations.forEach((registration) => {
        void registration.unregister();
      });
    });
    if ('caches' in window) {
      caches.keys().then((keys) => {
        keys
          .filter((key) => key.startsWith('warraichgoods-'))
          .forEach((key) => {
            void caches.delete(key);
          });
      });
    }
  }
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
