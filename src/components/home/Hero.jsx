import { useState } from 'react';
import { useLang } from '../../utils/lang.js';
import { prefersReducedMotion } from '../../utils/motion.js';

const PORTRAIT_ALT = {
  en: 'Jay Patric Grenacher, portrait taken outdoors.',
  de: 'Jay Patric Grenacher, Porträt im Freien.',
};

const ABOUT_PORTRAIT_ALT = {
  en: 'Jay Patric Grenacher, second portrait.',
  de: 'Jay Patric Grenacher, zweites Porträt.',
};

export default function Hero() {
  const [state, setState] = useState('main');
  const lang = useLang();

  const openAbout = () => {
    setState('about');
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  };

  return (
    <>
      <section className="hero" id="top" data-state={state}>
        {/* Darkroom atmosphere — amber safelight + film grain, no colour blobs */}
        <div className="hero__atmos" aria-hidden="true">
          <span className="hero__safelight hero__safelight--high" />
          <span className="hero__safelight hero__safelight--low" />
          <span className="hero__grain" />
        </div>

        {/* Print/photo registration marks framing the exposure */}
        <div className="hero__marks" aria-hidden="true">
          <span className="hero__mark hero__mark--tl" />
          <span className="hero__mark hero__mark--tr" />
          <span className="hero__mark hero__mark--bl" />
          <span className="hero__mark hero__mark--br" />
        </div>

        <div className="hero__grid shell">
          <div className="hero__title" inert={state === 'about'}>
            <a className="hero__logo hero__logo--svg" href="#top" aria-label="JPG">
              <span className="hero__logo-reveal" aria-hidden="true">
                <img className="hero__logo-img" src="/images/logos/jpg-portfolio-logo.svg" alt="" />
                <span className="hero__logo-dot" />
              </span>
            </a>

            <p className="hero__fullname">Jay Patric Grenacher</p>
            <p className="hero__subrole">
              <span data-show="en">Application development student · WISS Zurich</span>
              <span data-show="de">Informatiker EFZ in Ausbildung · WISS Zürich</span>
            </p>

            <h1 className="hero__tagline">
              <span data-show="en">I build <em>software</em> with an eye for <em>design</em>.</span>
              <span data-show="de">Ich entwickle <em>Software</em> mit Blick fürs <em>Design</em>.</span>
            </h1>

            <div className="hero__cta">
              <a className="btn btn--lg btn--accent" href="/developer#projects">
                <span data-show="en">View projects</span>
                <span data-show="de">Meine Projekte</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </a>
              <button className="btn btn--ghost btn--lg" onClick={openAbout} type="button">
                <span data-show="en">About me</span>
                <span data-show="de">Über mich</span>
              </button>
            </div>
            <a className="hero__availability" href="#contact">
              <span data-show="en">Open to an internship from summer 2027</span>
              <span data-show="de">Offen für ein Praktikum ab Sommer 2027</span>
            </a>
          </div>

          <aside className="hero__portrait">
            <div className="hero__portrait-wrap" id="hero-portrait-wrap">
              <div className="hero__portrait-glow" aria-hidden="true" />
              <image-slot
                id="hero-portrait"
                shape="rounded"
                radius="2"
                fit="cover"
                placeholder="Portrait"
                src="/images/placeholders/portrait.webp"
                alt={PORTRAIT_ALT[lang] || PORTRAIT_ALT.en}
                loading="eager"
                decoding="async"
                fetchpriority="high"
                style={{ width: '100%', height: '100%', display: 'block', background: '#141414' }}
              />
              <div className="hero__portrait-frame" aria-hidden="true" />
            </div>
          </aside>

          <div className="hero__aboutbox" inert={state !== 'about'} aria-hidden={state === 'about' ? 'false' : 'true'}>
            <div className="hero__aboutbox-head">
              <span className="eyebrow eyebrow--accent">{lang === 'de' ? 'Über mich' : 'About me'}</span>
              <button className="hero__aboutbox-close" onClick={() => setState('main')} type="button" aria-label={lang === 'de' ? 'Schliessen' : 'Close'}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>

            <h2 className="hero__aboutbox-title">
              <span data-show="en">Hi, I'm Jay.</span>
              <span data-show="de">Hi, ich bin Jay.</span>
            </h2>

            <div className="hero__aboutbox-body">
              <div className="hero__aboutbox-portrait">
                <image-slot
                  id="hero-portrait-about"
                  shape="rounded"
                  radius="10"
                  placeholder="Portrait"
                  src="/images/placeholders/portrait-about.webp"
                  alt={ABOUT_PORTRAIT_ALT[lang] || ABOUT_PORTRAIT_ALT.en}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', display: 'block', background: '#141414' }}
                />
              </div>

              <p data-show="en">
                I live in Aargau and study application development at <strong>WISS Zurich</strong>. I’m in the second year of my Swiss <strong>Informatiker EFZ</strong> qualification.
              </p>
              <p data-show="en">
                I used to design flyers, posters and business cards. I still ask the same question when I build an interface. What should someone notice first?
              </p>
              <p data-show="de">
                Ich komme aus dem Aargau und bin im zweiten Jahr meiner Ausbildung zum <strong>Informatiker EFZ</strong> mit Fachrichtung Applikationsentwicklung an der <strong>WISS Zürich</strong>.
              </p>
              <p data-show="de">
                Früher habe ich Flyer, Plakate und Visitenkarten gestaltet. Heute stelle ich mir beim Entwickeln einer Oberfläche dieselbe Frage wie damals. Was soll zuerst ins Auge fallen?
              </p>
            </div>

            <p className="hero__aboutbox-tags">
              <span data-show="en">Away from code: F1, sim racing, and a camera that's usually with me.</span>
              <span data-show="de">Abseits vom Code: F1, Simracing und eine Kamera, die meistens dabei ist.</span>
            </p>

            <div className="hero__aboutbox-cta">
              <a className="btn" href="/developer">
                <span data-show="en">My developer page</span><span data-show="de">Meine Entwickler-Seite</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </a>
              <a className="btn btn--ghost" href="/gallery">
                <span data-show="en">My gallery</span><span data-show="de">Meine Galerie</span>
              </a>
            </div>
          </div>

          <div className="hero__scroll">
            <span data-show="en">Scroll</span>
            <span data-show="de">Scrollen</span>
            <span className="hero__scroll-line" />
          </div>
        </div>
      </section>
    </>
  );
}
