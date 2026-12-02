import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (hash) {
      const targetId = hash.replace(/^#/, '');
      let attempts = 0;
      const tryScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        attempts += 1;
        if (attempts < 10) {
          window.setTimeout(tryScroll, 80);
        }
      };
      window.setTimeout(tryScroll, 40);
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};
