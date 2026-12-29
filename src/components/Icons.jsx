const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

/** Points "forward" — flips automatically in RTL via the .dir-icon class. */
export const ArrowForward = (p) => (
  <svg {...base} className={`dir-icon ${p.className || ''}`}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowUpRight = (p) => (
  <svg {...base} className={`dir-icon ${p.className || ''}`}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowUp = () => (<svg {...base}><path d="M12 19V5M6 11l6-6 6 6" /></svg>);
export const Menu = () => (<svg {...base}><path d="M4 8h16M4 16h16" /></svg>);
export const Close = () => (<svg {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const Globe = () => (
  <svg {...base} width="16" height="16"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" /></svg>
);
export const Clock = () => (<svg {...base} width="16" height="16"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const Image = () => (
  <svg {...base} width="28" height="28" strokeWidth="1.2"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m21 16-5-5-9 9" /></svg>
);
export const Instagram = ({ size = 22 }) => (
  <svg {...base} width={size} height={size}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
);
export const Spark = () => (<svg {...base} width="14" height="14"><path d="M12 3v18M3 12h18" /></svg>);
export const ExternalLink = () => (
  <svg {...base} width="17" height="17" strokeWidth="1.9"><path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" /></svg>
);
