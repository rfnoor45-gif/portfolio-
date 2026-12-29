import { useEffect } from 'react';
import { useLang, pick } from '../hooks/useLang.js';
import { projects, getProject } from '../data/projects.js';
import { fmtNum } from './ProjectCard.jsx';
import Reveal from './Reveal.jsx';
import { ArrowForward } from './Icons.jsx';
import VisitButton from './VisitButton.jsx';

export default function ProjectDetail({ id }) {
  const { lang, t } = useLang();
  const project = getProject(id);
  const index = projects.findIndex((p) => p.id === id);

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!project) {
    return (
      <main id="main" className="detail detail--missing container">
        <p>{t.detail.notFound}</p>
        <a href="#projects" className="btn btn--ghost">{t.detail.back}<ArrowForward /></a>
      </main>
    );
  }

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const others = projects.length > 1 ? [prev, next].filter((p, i, a) => p.id !== project.id && a.findIndex((q) => q.id === p.id) === i) : [];

  return (
    <main id="main" className={`detail detail--${project.theme}`}>
      <section className="dhero" aria-labelledby="d-title">
        <div className="dhero__media">
          <img src={project.cover.src} srcSet={`${project.cover.small} 800w, ${project.cover.src} 1600w`} sizes="100vw"
            alt={pick(project.cover.alt, lang)} width="1600" height="1000" fetchpriority="high" decoding="async" />
        </div>
        <div className="container dhero__content">
          <a href="#projects" className="back-link"><ArrowForward className="flip" />{t.detail.back}</a>
          <div className="dhero__meta hero__in" style={{ '--d': '120ms' }}>
            <span className="pcard__num">{fmtNum(index + 1, lang)}</span>
            <span className="pcard__cat">{pick(project.category, lang)}</span>
            <span className={`status status--${project.status}`}>{t.status[project.status]}</span>
          </div>
          <h1 id="d-title" className="dhero__title hero__in" style={{ '--d': '220ms' }}>
            {project.name}
            {lang === 'ar' && project.nameAr && <span>{project.nameAr}</span>}
          </h1>
          <div className="hero__in" style={{ '--d': '340ms' }}>
            <VisitButton project={project} t={t} />
          </div>
        </div>
      </section>

      <section className="container dbody">
        <div className="dbody__grid">
          <div>
            <Reveal className="dblock">
              <h2 className="dblock__label">{t.detail.overview}</h2>
              <p className="dblock__lead">{pick(project.overview, lang)}</p>
            </Reveal>
            <Reveal className="dblock" delay={80}>
              <h2 className="dblock__label">{t.detail.purpose}</h2>
              <p className="dblock__text">{pick(project.purpose, lang)}</p>
            </Reveal>
          </div>
          <Reveal className="dblock dfeatures" delay={120}>
            <h2 className="dblock__label">{t.detail.features}</h2>
            <ol>
              {project.features.map((f, i) => (
                <li key={i}><span>{fmtNum(i + 1, lang)}</span>{pick(f, lang)}</li>
              ))}
            </ol>
          </Reveal>
        </div>

        {project.gallery.length > 0 && (
          <Reveal className="dblock dgallery">
            <h2 className="dblock__label">{t.detail.screenshots}</h2>
            <div className="dgallery__grid">
              {project.gallery.map((g, i) => (
                <figure key={g.src} className={i === 0 ? 'is-wide' : ''}>
                  <img src={g.src} alt={pick(g.alt, lang)} loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>
          </Reveal>
        )}
      </section>

      {others.length > 0 && (
        <nav className="container dnext" aria-label={t.detail.others}>
          <h2 className="dblock__label">{t.detail.others}</h2>
          <div className="dnext__grid">
            {others.map((p) => {
              const isNext = p.id === next.id;
              return (
                <a key={p.id} href={`#project-${p.id}`} className={`dnext__card ${isNext ? 'is-next' : 'is-prev'}`}>
                  <img src={p.cover.small} alt="" loading="lazy" decoding="async" width="800" height="500" />
                  <span className="dnext__shade" />
                  <span className="dnext__text">
                    <span className="dnext__dir">
                      {!isNext && <ArrowForward className="flip" />}
                      {isNext ? t.detail.next : t.detail.prev}
                      {isNext && <ArrowForward />}
                    </span>
                    <span className="dnext__name">{p.name}</span>
                    <span className="dnext__cat">{pick(p.category, lang)}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </main>
  );
}
