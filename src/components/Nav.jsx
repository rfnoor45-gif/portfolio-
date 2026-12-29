import { useEffect, useState } from 'react';
import { useLang } from '../hooks/useLang.js';
import { goToSection, SECTIONS } from '../hooks/useRoute.js';
import { site } from '../config/site.js';
import { Menu, Close, Globe, Instagram } from './Icons.jsx';

export default function Nav({ route }) {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('projects');

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // Highlight the section in view (home page only)
  useEffect(() => {
    if (route.view !== 'home') { setActive('projects'); return; }
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === 'projects' && window.scrollY < 200 ? 'home' : e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [route.view, lang]);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id) => (e) => { e.preventDefault(); setOpen(false); goToSection(id); };
  const nextLang = lang === 'ar' ? 'en' : 'ar';

  return (
    <header className={`nav ${scrolled || route.view === 'project' ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner container">
        <a href="#home" className="brand" onClick={go('home')} aria-label={site.name[lang]}>
          <span className="brand__mark" aria-hidden="true">ع</span>
          <span className="brand__name">{site.name[lang]}</span>
        </a>

        <nav className="nav__links" aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`} onClick={go(id)} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'true' : undefined}>
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          {site.instagram.url && (
            <a className="ig-btn" href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={t.nav.instagramAria}>
              <Instagram size={18} />
              <span className="ig-btn__label">{t.nav.instagram}</span>
            </a>
          )}
          <button className="lang-btn" onClick={() => setLang(nextLang)} aria-label={`${t.nav.language}: ${t.langToggle.aria}`} lang={nextLang}>
            <Globe />
            <span>{t.langToggle.label}</span>
          </button>
          <button className="menu-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.nav.close : t.nav.menu}>
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="sheet" hidden={!open}>
        <nav className="sheet__links container" aria-label={t.nav.menu}>
          {SECTIONS.map((id, i) => (
            <a key={id} href={`#${id}`} onClick={go(id)} style={{ '--i': i }}>
              <span className="sheet__num">0{i + 1}</span>
              {t.nav[id]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
