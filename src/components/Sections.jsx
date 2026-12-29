import { useLang } from '../hooks/useLang.js';
import { projects } from '../data/projects.js';
import { site } from '../config/site.js';
import ProjectCard, { fmtNum } from './ProjectCard.jsx';
import Reveal from './Reveal.jsx';
import { Instagram, ArrowUpRight, ArrowUp } from './Icons.jsx';

export function Projects() {
  const { lang, t } = useLang();
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow"><span className="eyebrow__line" />{t.projects.eyebrow}</p>
          <h2 id="projects-title" className="section__title">
            {t.projects.title}
            <sup className="section__count">{fmtNum(projects.length, lang)}</sup>
          </h2>
        </Reveal>
        <div className="projects__list">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { lang, t } = useLang();
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal className="about__side">
          <p className="eyebrow"><span className="eyebrow__line" />{t.about.eyebrow}</p>
          <h2 id="about-title" className="section__title">{t.about.title}</h2>
        </Reveal>

        <div className="about__main">
          <Reveal as="p" className="about__name" delay={80}>
            {site.name.ar}
            {lang === 'en' && <span>{site.name.en}</span>}
          </Reveal>
          <Reveal as="p" className="about__headline" delay={120}>
            {t.about.headline}
            {t.about.headlineEn && <span lang="en" dir="ltr">{t.about.headlineEn}</span>}
          </Reveal>
          <Reveal as="p" className="about__intro" delay={180}>{t.about.intro}</Reveal>

          <div className="about__lists">
            <Reveal delay={220}>
              <h3 className="about__label">{t.about.interests}</h3>
              <ul className="taglist">
                {t.about.interestList.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={300}>
              <h3 className="about__label">{t.about.skills}</h3>
              <ul className="taglist taglist--accent">
                {t.about.skillList.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useLang();
  const { url, handle } = site.instagram;
  const ready = Boolean(url);

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__inner">
        <Reveal as="p" className="eyebrow eyebrow--center"><span className="eyebrow__line" />{t.contact.eyebrow}</Reveal>
        <Reveal as="h2" id="contact-title" className="contact__title" delay={80}>{t.contact.title}</Reveal>
        <Reveal as="p" className="contact__desc" delay={160}>{t.contact.desc}</Reveal>
        <Reveal delay={240}>
          {ready ? (
            <a className="ig" href={url} target="_blank" rel="noopener noreferrer">
              <span className="ig__icon"><Instagram size={26} /></span>
              <span className="ig__text">
                <span className="ig__label">{t.contact.cta}</span>
                {handle && <span className="ig__handle" dir="ltr">@{handle}</span>}
              </span>
              <ArrowUpRight className="ig__arrow" />
            </a>
          ) : (
            <span className="ig ig--pending" role="note">
              <span className="ig__icon"><Instagram size={26} /></span>
              <span className="ig__text">
                <span className="ig__label">Instagram</span>
                <span className="ig__handle">{t.contact.pending}</span>
              </span>
            </span>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { lang, t } = useLang();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {site.year} {site.name[lang]}. {t.footer.rights}</p>
        <button className="footer__top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {t.footer.top}<ArrowUp />
        </button>
      </div>
    </footer>
  );
}
