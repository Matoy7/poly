import { useEffect, useState } from 'react';

// Minimal hash router — works on GitHub Pages without 404 rewrites.
// Supports in-page anchors: #/support#contact
const parse = () => {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, anchor = ''] = raw.split('#');
  const [path, query = ''] = pathPart.split('?');
  return { path: path.startsWith('/') ? path : '/', anchor, query };
};

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const onChange = () => {
      const next = parse();
      setRoute(next);
      requestAnimationFrame(() => {
        const el = next.anchor && document.getElementById(next.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
      });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export const href = (path) => `#${path}`;

export const navigate = (path) => {
  window.location.hash = path;
};

export const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;
