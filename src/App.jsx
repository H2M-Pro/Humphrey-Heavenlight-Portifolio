import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { WhatsAppButton } from './components/WhatsAppButton';

export const App = () => {
  const [theme, setTheme] = useState(() => (
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  ));
  const [isPageReady, setIsPageReady] = useState(() => document.readyState === 'complete');
  const [isLogoReady, setIsLogoReady] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const loadingStartedAt = useRef(null);

  useEffect(() => {
    let active = true;
    loadingStartedAt.current = performance.now();
    const markPageReady = () => {
      Promise.resolve(document.fonts?.ready).then(
        () => {
          if (active) setIsPageReady(true);
        },
        (error) => {
          console.error('Unable to confirm font readiness.', error);
          if (active) setIsPageReady(true);
        },
      );
    };

    if (document.readyState === 'complete') {
      markPageReady();
    } else {
      window.addEventListener('load', markPageReady, { once: true });
    }

    return () => {
      active = false;
      window.removeEventListener('load', markPageReady);
    };
  }, []);

  useEffect(() => {
    if (!isPageReady || !isLogoReady) return undefined;

    const minimumDuration = 650;
    const elapsed = performance.now() - loadingStartedAt.current;
    const remaining = Math.max(0, minimumDuration - elapsed);
    const timer = window.setTimeout(() => setIsReady(true), remaining);

    return () => window.clearTimeout(timer);
  }, [isPageReady, isLogoReady]);

  useEffect(() => {
    if (isReady) return undefined;

    const fallbackTimer = window.setTimeout(() => setIsReady(true), 8000);
    return () => window.clearTimeout(fallbackTimer);
  }, [isReady]);

  useEffect(() => {
    if (!isReady) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const exitTimer = window.setTimeout(
      () => setShowPreloader(false),
      reducedMotion ? 0 : 460,
    );

    return () => window.clearTimeout(exitTimer);
  }, [isReady]);

  useEffect(() => {
    if (!showPreloader) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showPreloader]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      nextTheme === 'dark' ? '#0B1220' : '#FFFFFF',
    );
    setTheme(nextTheme);

    try {
      window.localStorage.setItem('h2m-theme', nextTheme);
    } catch (error) {
      console.error('Unable to save the selected theme preference.', error);
    }
  };

  return (
    <div className="app" aria-busy={!isReady}>
      <div
        className={`portfolio-content${isReady ? ' portfolio-content--ready' : ''}`}
        aria-hidden={!isReady}
        inert={!isReady}
      >
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Education />
          <section className="section section--muted" id="skills" aria-labelledby="skills-title">
            <div className="section-container">
              <div className="section-heading">
                <span className="eyebrow">What I work with</span>
                <h2 className="section-title" id="skills-title">Technical skills</h2>
                <p className="section-subtitle">
                  Technologies documented across my projects and development work.
                </p>
              </div>
              <div className="skills-grid">
                {[
                  { category: 'Programming languages', items: ['JavaScript', 'Java', 'PHP'] },
                  { category: 'Frontend development', items: ['HTML', 'CSS', 'React'] },
                  { category: 'Backend development', items: ['Spring Boot', 'PHP'] },
                  { category: 'Databases', items: ['MySQL'] },
                ].map(({ category, items }) => (
                  <article className="skill-card" key={category}>
                    <h3>{category}</h3>
                    <ul className="skill-badges" aria-label={category}>
                      {items.map((item) => <li className="skill-badge" key={item}>{item}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <Projects />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
      {showPreloader && (
        <Preloader
          isExiting={isReady}
          onLogoLoad={() => setIsLogoReady(true)}
          onLogoError={(error) => {
            console.error('Unable to load the H2M preloader logo.', error);
            setIsLogoReady(true);
          }}
        />
      )}
    </div>
  );
};
