import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, RotateCcw, Square } from 'lucide-react';
import { experience, personalNotes } from './portfolioContent';
import './portfolio-sections.css';

export function ExperienceSection() {
  return (
    <section id="experience" className="portfolio-experience" aria-labelledby="experience-heading">
      <div className="portfolio-section-inner portfolio-experience-grid">
        <div className="portfolio-section-intro">
          <h2 id="experience-heading">Experience<span className="period">.</span></h2>
          <p>A bridge between software engineering and creative, user-centered design.</p>
          <a className="portfolio-inline-link" href="https://www.linkedin.com/in/evelina-lurye-ux-engineer/" target="_blank" rel="noreferrer">
            View my LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ol className="portfolio-experience-list">
          {experience.map(item => (
            <li key={item.company} className="portfolio-experience-row">
              <div className="portfolio-experience-info">
                {item.role && <p className="portfolio-role">{item.role}</p>}
                <h3>{item.company}</h3>
                {item.description && <p className="portfolio-role-description">{item.description}</p>}
                {item.caseStudy && (
                  <a className="portfolio-case-link" href={item.caseStudy}>
                    View case study <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
              {(item.period || item.location) && (
                <div className="portfolio-experience-meta">
                  {item.period && <span>{item.period}</span>}
                  {item.location && <span>{item.location}</span>}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const palettes = [
  { name: 'Blush', background: '#f4b2d8', foreground: '#211921', accent: '#f6edec' },
  { name: 'Lilac', background: '#d9c8fa', foreground: '#262039', accent: '#fbf8f4' },
  { name: 'Lime', background: '#def268', foreground: '#25281a', accent: '#fbf8f0' },
] as const;

function MotionExperiment() {
  const [run, setRun] = useState(0);
  return (
    <article className="portfolio-experiment">
      <div className="portfolio-motion-preview">
        <div key={run} className={run ? 'portfolio-motion-objects is-animating' : 'portfolio-motion-objects'} aria-hidden="true">
          <span className="motion-shape motion-shape-one" />
          <span className="motion-shape motion-shape-two" />
          <span className="motion-shape motion-shape-three" />
        </div>
        <button className="portfolio-experiment-control" onClick={() => setRun(val => val + 1)}>
          {run ? <RotateCcw size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          {run ? 'Replay' : 'Play'}
        </button>
      </div>
      <div className="portfolio-experiment-caption">
        <div>
          <h3>Motion study</h3>
          <p>Exploring transformation, timing, and shape.</p>
        </div>
        <span>CSS</span>
      </div>
    </article>
  );
}

function ColorExperiment() {
  const [chosen, setChosen] = useState(0);
  const palette = palettes[chosen];
  return (
    <article className="portfolio-experiment">
      <div className="portfolio-color-preview" style={{ background: palette.background, color: palette.foreground }}>
        <div className="color-composition" aria-hidden="true">
          <span className="color-type">hello<span style={{ color: palette.accent }}>.</span></span>
          <span className="color-circle" style={{ background: palette.accent }} />
          <span className="color-square" style={{ background: palette.foreground }} />
        </div>
        <div className="portfolio-palette-options" role="group" aria-label="Choose a color palette">
          {palettes.map((option, index) => (
            <button
              key={option.name}
              type="button"
              className="portfolio-palette-swatch"
              style={{ background: option.background }}
              aria-label={option.name}
              aria-pressed={chosen === index}
              title={option.name}
              onClick={() => setChosen(index)}
            />
          ))}
        </div>
      </div>
      <div className="portfolio-experiment-caption">
        <div>
          <h3>Color study</h3>
          <p>Same composition, different moods.</p>
        </div>
        <span>CSS + React</span>
      </div>
    </article>
  );
}

function AnimatedIconStudy() {
  const preview = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    setRun(value => value + 1);
    setPlaying(true);
  };

  useEffect(() => {
    if (!preview.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        play();
        observer.disconnect();
      }
    }, { threshold: .45 });
    observer.observe(preview.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => setPlaying(false), 1950);
    return () => window.clearTimeout(timeout);
  }, [run, playing]);

  const source = (name: string) => playing
    ? `/playground/${name}.gif?play=${run}`
    : `/playground/${name}-still.png`;

  return (
    <article className="portfolio-experiment portfolio-icon-study">
      <div className="portfolio-icon-preview" ref={preview}>
        <div className="portfolio-icon-display">
          <img src={source('animated-icons')} alt="Power, right arrow, microphone, and infinity symbols, drawn in sequence" width={1920} height={314} />
        </div>
        <div className="portfolio-icon-toolbar">
          <div className="portfolio-icon-scale">
            <img src={source('animated-alt-expand')} alt="The same four icons at their actual interface size" width={148} height={24} />
            <span>24 px</span>
          </div>
          <button type="button" className="portfolio-icon-control" onClick={playing ? () => setPlaying(false) : play}>
            {playing ? <Square size={14} aria-hidden="true"/> : run ? <RotateCcw size={15} aria-hidden="true"/> : <Play size={15} aria-hidden="true"/>}
            {playing ? 'Stop' : run ? 'Replay animation' : 'Play animation'}
          </button>
        </div>
      </div>
      <div className="portfolio-experiment-caption">
        <div>
          <h3>Animated icons</h3>
          <p>Exploring how a simple line can become a recognizable interface symbol — at both presentation and interface scale.</p>
        </div>
        <span>Figma</span>
      </div>
    </article>
  );
}

export function PlaygroundSection() {
  return (
    <section id="playground" className="portfolio-playground" aria-labelledby="playground-heading">
      <div className="portfolio-section-inner">
        <div className="portfolio-playground-intro">
          <h2 id="playground-heading">Room to <em>play.</em></h2>
          <p>Small experiments in interaction, motion, and the delightful details that make interfaces feel alive.</p>
        </div>
        <div className="portfolio-experiment-grid">
          <AnimatedIconStudy />
          <MotionExperiment />
          <ColorExperiment />
        </div>
      </div>
    </section>
  );
}

export function PersonalNotes() {
  if (!personalNotes.length) return null;
  return (
    <div className="portfolio-personal-notes">
      <h3>Outside the screen</h3>
      <div className="portfolio-personal-grid">
        {personalNotes.map(note => (
          <article key={note.title} className="portfolio-personal-note">
            {note.image && <img src={note.image} alt={note.imageAlt || ''} loading="lazy" />}
            <h4>{note.href ? <a href={note.href} target="_blank" rel="noreferrer">{note.title} <ArrowUpRight size={13} aria-hidden="true" /></a> : note.title}</h4>
            <p>{note.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
