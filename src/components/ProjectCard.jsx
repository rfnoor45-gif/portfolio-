import { useLang, pick } from '../hooks/useLang.js';
import { ArrowForward } from './Icons.jsx';
import Reveal from './Reveal.jsx';
import VisitButton from './VisitButton.jsx';

export const fmtNum = (n, lang) =>
  lang === 'ar' ? n.toLocaleString('ar-EG', { minimumIntegerDigits: 2 }) : String(n).padStart(2, '0');

export default function ProjectCard({ project, index }) {
  const { lang, t } = useLang();
  const href = `#project-${project.id}`;
  const titleId = `card-${project.id}`;
  const altName = lang === 'ar' ? project.nameAr : null;

  return (
    <Reveal as="article" className={`pcard pcard--${project.theme} ${index % 2 ? 'pcard--flip' : ''}`} aria-labelledby={titleId}>
      <a href={href} className="pcard__media" tabIndex={-1} aria-hidden="true">
        <img
          src={project.cover.small}
          srcSet={`${project.cover.small} 800w, ${project.cover.src} 1600w`}
          sizes="(min-width: 960px) 60vw, 100vw"
          alt=""
          loading="lazy"
          decoding="async"
          width="1600"
          height="1000"
        />
        <span className="pcard__shine" />
      </a>

      <div className="pcard__body">
        <div className="pcard__meta">
          <span className="pcard__num">{fmtNum(index + 1, lang)}</span>
          <span className="pcard__cat">{pick(project.category, lang)}</span>
        </div>
        <h3 id={titleId} className="pcard__title">
          <a href={href}>{project.name}</a>
          {altName && <span className="pcard__alt">{altName}</span>}
        </h3>
        <p className="pcard__desc">{pick(project.summary, lang)}</p>
        <div className="pcard__actions">
          <VisitButton project={project} t={t} />
          <a href={href} className="btn btn--ghost" aria-label={`${t.projects.explore}: ${project.name}`}>
            {t.projects.explore}
            <ArrowForward />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
