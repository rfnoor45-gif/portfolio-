import { useEffect, useState } from 'react';

/**
 * Tiny hash router. Uses plain #names so links work everywhere:
 *   #home #projects #about #contact  → home page, scrolled to section
 *   #project-<id>                    → project details page
 */
export const SECTIONS = ['home', 'projects', 'about', 'contact'];

function parse() {
  const h = decodeURIComponent(window.location.hash.replace(/^#/, ''));
  if (h.startsWith('project-')) return { view: 'project', id: h.slice(8), section: null };
  return { view: 'home', id: null, section: SECTIONS.includes(h) ? h : null };
}

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function scrollToSection(id, smooth = true) {
  const el = document.getElementById(id);
  if (!el && id !== 'home') return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Projects is the first section, so it (like Home) means the top of the page
  const top = id === 'home' || id === 'projects' ? 0 : el.getBoundingClientRect().top + window.scrollY - 64;
  window.scrollTo({ top, behavior: smooth && !reduce ? 'smooth' : 'auto' });
}

/** Navigate to a home section from anywhere. */
export function goToSection(id) {
  if (window.location.hash.startsWith('#project-')) {
    window.location.hash = id; // route change; Home scrolls on mount
  } else {
    try { history.replaceState(null, '', `#${id}`); } catch { /* sandboxed */ }
    scrollToSection(id);
  }
}
