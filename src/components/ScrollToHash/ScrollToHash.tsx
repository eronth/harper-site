import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scrolls to the element a #hash names. The browser can't do it for us: React hasn't drawn the page yet when it looks. */
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) return;
    let id = hash.slice(1);
    try { id = decodeURIComponent(id); } catch { /* a stray % in the URL; use it as typed */ }
    document.getElementById(id)?.scrollIntoView();
  }, [pathname, hash, key]);

  return null;
}
