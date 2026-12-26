import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import EsteeCaseStudy from './EsteeCaseStudy';
import PricePilotCaseStudy from './PricePilotCaseStudy';
import ByotCaseStudy from './ByotCaseStudy';
import { Analytics } from '@vercel/analytics/react';
import { PlaygroundSection, PersonalNotes } from './PortfolioSections';
import { GmailMark, PuzzleComposition, HeroLinks, ExpertiseSection, HomeExperience, ContactSection } from './HomeSections';
import './home-redesign.css';
import { HeroBackground } from './HeroBackground';

function Avatar() {
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener('change', updatePreference);
    let frame = 0;
    const follow = (event: PointerEvent) => {
      if (preference.matches || event.pointerType === 'touch' || !scene.current) return;
      const bounds = scene.current.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      const x = Math.max(-1, Math.min(1, (event.clientX - centerX) / (window.innerWidth * .45)));
      const y = Math.max(-1, Math.min(1, (event.clientY - centerY) / (window.innerHeight * .48)));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setLook({ x, y }));
    };
    const reset = () => setLook({ x: 0, y: 0 });
    window.addEventListener('pointermove', follow, { passive: true });
    window.addEventListener('blur', reset);
    return () => { cancelAnimationFrame(frame); preference.removeEventListener('change', updatePreference); window.removeEventListener('pointermove', follow); window.removeEventListener('blur', reset); };
  }, []);
  const x = reducedMotion ? 0 : look.x;
  const y = reducedMotion ? 0 : look.y;
  return <div ref={scene} className={`avatar-scene svg-avatar-scene${reducedMotion ? ' reduce-avatar-motion' : ''}`} aria-label="Playful illustrated character whose eyes follow your cursor" role="img">
    <div className="avatar-blob" aria-hidden="true" />
    <svg className="svg-character" viewBox="0 0 440 440" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#39242c"/><stop offset="1" stopColor="#1a1724"/></linearGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f4b28e"/><stop offset="1" stopColor="#e99479"/></linearGradient>
      </defs>
      <g className="character-head" style={{transform: `translate(${x * 7}px, ${y * 5}px) rotate(${x * 3}deg)`}}>
        <path d="M112 334 Q82 242 96 163 Q108 59 219 58 Q338 52 350 167 Q362 263 337 341 Q298 386 216 379 Q137 381 112 334Z" fill="url(#hair)"/>
        <path d="M122 340 Q161 311 221 320 Q281 307 327 345 L351 440 H93Z" fill="#252638"/>
        <path d="M190 300 L190 357 Q220 383 252 357 L252 300Z" fill="#e79c7f"/>
        <ellipse cx="220" cy="218" rx="105" ry="126" fill="url(#skin)"/>
        <ellipse cx="117" cy="232" rx="18" ry="28" fill="#eba17f"/><ellipse cx="323" cy="232" rx="18" ry="28" fill="#eba17f"/>
        <path d="M112 192 Q110 74 216 74 Q318 68 328 185 Q301 151 280 126 Q236 164 175 147 Q145 170 112 192Z" fill="url(#hair)"/>
        <path d="M123 155 Q155 97 228 99 Q290 103 321 154" fill="none" stroke="#54404a" strokeWidth="8" strokeLinecap="round" opacity=".65"/>
        <path d="M147 183 Q169 170 195 183 M246 183 Q272 169 295 183" fill="none" stroke="#38212a" strokeWidth="9" strokeLinecap="round"/>
        <ellipse cx="171" cy="215" rx="32" ry="24" fill="#fffaf3"/><ellipse cx="268" cy="215" rx="32" ry="24" fill="#fffaf3"/>
        <g style={{transform:`translate(${x * 10}px, ${y * 8}px)`}} className="moving-pupils"><circle cx="171" cy="216" r="14" fill="#5c3b2c"/><circle cx="268" cy="216" r="14" fill="#5c3b2c"/><circle cx="171" cy="216" r="8" fill="#18151b"/><circle cx="268" cy="216" r="8" fill="#18151b"/><circle cx="176" cy="211" r="4" fill="white"/><circle cx="273" cy="211" r="4" fill="white"/></g>
        <g className="eyelids"><path d="M139 198 Q171 190 203 198 L203 200 Q171 227 139 200Z" fill="#e9a081"/><path d="M236 198 Q268 190 300 198 L300 200 Q268 227 236 200Z" fill="#e9a081"/></g>
        <path d="M217 226 Q210 253 219 255" fill="none" stroke="#cb7e68" strokeWidth="4" strokeLinecap="round"/>
        <path d="M184 281 Q220 310 257 280 Q218 293 184 281Z" fill="#ad5168"/><path d="M190 283 Q219 296 252 282" fill="none" stroke="#f4a6a5" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="158" cy="260" r="3" fill="#c77f68"/><circle cx="170" cy="267" r="2" fill="#c77f68"/><circle cx="282" cy="259" r="3" fill="#c77f68"/><circle cx="292" cy="268" r="2" fill="#c77f68"/>
        <circle cx="118" cy="255" r="7" fill="#d7ed37"/><circle cx="323" cy="255" r="7" fill="#d7ed37"/>
        <path d="M114 169 Q86 265 131 336 M326 165 Q363 257 326 337" fill="none" stroke="#2c1b26" strokeWidth="26" strokeLinecap="round"/>
      </g>
    </svg>
    <span className="accent-rays" aria-hidden="true">✳</span>
    <span className="avatar-sparkle" aria-hidden="true">✦</span>
  </div>;
}

const projects = [
  { number: '01', label: 'ENTERPRISE DESIGN ENGINEERING', title: 'Estée Lauder Companies', description: 'Reusable React experiences across distinct beauty brands, with a focus on design fidelity and performance.', theme: 'estee', tags: ['React', 'Drupal', 'Cross-brand UI'], icon: 'ELC', preview: '/brand/glam-desktop.webp' },
  { number: '02', label: 'INDEPENDENT PRODUCT', title: 'BYOT Journal', description: 'A launched voice-first journal evolving through usability research, personal reflection, and AI-assisted design engineering.', theme: 'byot', tags: ['Product design', 'React', 'AI'], icon: 'byot.', preview: '/byot/redesigned-homepage.jpg' },
  { number: '03', label: 'ENTERPRISE PRODUCT PROTOTYPE', title: 'PricePilot', description: 'A role-aware workspace for pricing exceptions, financial insights, and cross-departmental approvals.', theme: 'pricepilot', tags: ['Product design', 'Design engineering', 'AI-assisted'], icon: 'PricePilot', preview: '/pricepilot/sales.webp' },
  { number: '04', label: 'INDEPENDENT PRODUCT', title: 'Aura Pomodoro', description: 'A calming focus timer that brings together Pomodoro sessions, daily tasks, progress tracking, and ambient sound.', theme: 'aura', tags: ['Product design', 'Design engineering', 'Interaction design'], icon: 'Aura', preview: '/aura/preview.webp' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const route = window.location.pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    if (route === '/') {
      const id = window.location.hash.slice(1);
      if (['work', 'experience', 'playground', 'about', 'contact', 'top'].includes(id)) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      }
    }
  }, [route]);

  if (route === '/work/byot') return <><ByotCaseStudy /><Analytics /></>;
  if (route === '/work/pricepilot') return <><PricePilotCaseStudy /><Analytics /></>;
  if (route === '/work/estee') return <><EsteeCaseStudy /><Analytics /></>;
  return <>
    <div className="portfolio-home">
      <header className="site-header"><a className="wordmark" href="#top" aria-label="Evelina Lurye, back to top">Evelina Lurye<span>.</span></a>
        <button type="button" className="mobile-menu" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? 'Close' : 'Menu'}</button>
        <nav
          id="main-nav"
          className={menuOpen ? 'nav nav-open' : 'nav'}
          aria-label="Main navigation"
        >
          <a href="#work" onClick={() => setMenuOpen(false)}>
            Selected work
          </a>

          <a href="#experience" onClick={() => setMenuOpen(false)}>
            Experience
          </a>

          <div className="header-socials" role="group" aria-label="Contact links">
            <a
              href="https://www.linkedin.com/in/evelina-lurye-ux-engineer/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <Linkedin size={21} aria-hidden="true" />
            </a>

            <a
              href="https://github.com/elurye"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github size={21} aria-hidden="true" />
            </a>

            <a
              href="mailto:evelinalurye@gmail.com"
              aria-label="Email Evelina"
              title="Email Evelina"
            >
              <GmailMark />
            </a>
          </div>
        </nav>
      </header>
      <main id="top">
        <section className="home-hero hero-background-layout" aria-labelledby="hero-title">
          <div className="home-hero-inner">
            <HeroBackground/>
            <div className="home-hero-copy">
              <div className="hero-intro">
                <div className="home-avatar"><Avatar/></div>
                <div className="hero-intro-text">
                  <p className="hero-greeting">Hi, I’m Evelina.</p>
                  <h1 id="hero-title">Design Engineer<span>.</span></h1>
                  <p className="hero-tagline">I make thoughtful things work beautifully.</p>
                </div>
              </div>
            </div>
          </div>
          <HeroLinks/>
        </section>
        <ExpertiseSection/>
        <section id="work" className="home-work" aria-labelledby="work-heading">
          <div className="home-section-wrap">
            <div className="home-work-head"><h2 id="work-heading">Selected work.</h2></div>
            <div className="home-projects">
              {projects.map(project => {
                const isAura = project.theme === 'aura';
                const href = isAura ? 'https://aura-pomodoro-sage.vercel.app/' : '/work/' + project.theme;
                const externalProps = isAura ? { target: '_blank', rel: 'noopener noreferrer' } : {};
                return <article className="home-project" key={project.number}>
                  <a className={`home-project-image home-project-${project.theme}`} href={href} {...externalProps} aria-label={isAura ? `Try ${project.title} (opens in a new tab)` : `Explore ${project.title}`}>
                    <div className="home-project-browser"><img src={project.preview} alt={project.title + ' project preview'} loading="lazy"/></div>
                    <span className="home-project-arrow"><ArrowUpRight size={24} aria-hidden="true"/></span>
                  </a>
                  <div className="home-project-details">
                    <p className="home-project-category">{project.label}</p>
                    <h3><a href={href} {...externalProps}>{project.title}</a></h3>
                    <p>{project.description}</p>
                    <div className="home-project-links">
                      <a className="home-inline-link" href={href} {...externalProps}>{isAura ? "Live demo" : "View case study"} <ArrowUpRight size={15}/></a>
                      {project.theme === 'byot' && <a className="home-inline-link" href="https://byot-journal.com/" target="_blank" rel="noopener noreferrer">Live product <ArrowUpRight size={15}/></a>}
                      {project.theme === 'pricepilot' && <a className="home-inline-link" href="https://pricepilot-inc.vercel.app/" target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={15}/></a>}
                    </div>
                    <div className="home-project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </article>
              })}
            </div>
          </div>
        </section>
        <HomeExperience/>
        <PlaygroundSection/>
        <section id="about" className="home-about" aria-labelledby="about-heading">
          <div className="home-section-wrap home-about-inner">
            <div>
              <h2 id="about-heading">A little about me.</h2>
              <p>After spending the better part of my career working with Product Designers as an Frontend Engineer, I discovered a passion for bridging the gap between raw code and user empathy in UX Design. I always wanted to be involved in more than just how something was built. I wanted to understand why people needed it and how it could work better for them.</p>
              <p>These days, I’m happiest when I can move between design and code, experiment, and turn an idea into something real.</p>
              <PersonalNotes/>
            </div>
            <div className="home-about-play"><PuzzleComposition compact/></div>
          </div>
        </section>
        <ContactSection/>
      </main>
      <footer className="home-footer"><span>© {new Date().getFullYear()} Evelina Lurye</span><a href="#top">Back to top ↑</a></footer>
    </div>
    <Analytics/>
  </>;
}
