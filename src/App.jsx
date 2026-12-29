import { useEffect } from 'react';
import { LangProvider, useLangState } from './hooks/useLang.js';
import { useRoute, scrollToSection } from './hooks/useRoute.js';
import Nav from './components/Nav.jsx';
import { Projects, About, Contact, Footer } from './components/Sections.jsx';
import ProjectDetail from './components/ProjectDetail.jsx';

function Home({ section }) {
  useEffect(() => {
    if (section && section !== 'home') {
      requestAnimationFrame(() => scrollToSection(section, false));
    } else {
      window.scrollTo(0, 0);
    }
    // only on mount: later nav clicks scroll themselves
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <main id="main">
      <Projects />
      <About />
      <Contact />
    </main>
  );
}

export default function App() {
  const lang = useLangState();
  const route = useRoute();
  const pageKey = route.view === 'project' ? `p-${route.id}` : 'home';

  return (
    <LangProvider value={lang}>
      <a href="#main" className="skip">{lang.t.skip}</a>
      <div className="ambient" aria-hidden="true"><span /><span /></div>
      <Nav route={route} />
      <div className={`page ${lang.switching ? 'is-switching' : ''}`} key={pageKey}>
        {route.view === 'project' ? <ProjectDetail id={route.id} /> : <Home section={route.section} />}
        <Footer />
      </div>
    </LangProvider>
  );
}
