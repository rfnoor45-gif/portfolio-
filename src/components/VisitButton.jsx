import { ExternalLink, Clock } from './Icons.jsx';

/**
 * Amber "Visit Website" button. The project URL is only ever used as the
 * href — it is never rendered as visible text.
 */
export default function VisitButton({ project, t, className = '' }) {
  if (project.url) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn--primary btn--visit ${className}`}
        aria-label={`${t.detail.visit}: ${project.name} (${t.detail.opensNew})`}
        data-project={project.id}
      >
        {t.detail.visit}
        <ExternalLink />
      </a>
    );
  }
  return (
    <span className={`btn btn--disabled ${className}`} role="note" aria-label={t.detail.unavailableNote}>
      <Clock />{t.detail.unavailable}
    </span>
  );
}
