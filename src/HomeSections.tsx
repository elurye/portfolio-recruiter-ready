import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Github, Plus } from 'lucide-react';
import { experience } from './portfolioContent';

const palette = ['#b9c99a', '#9baeb2', '#edb9c8', '#d6babe', '#a69ab3', '#404942', '#f1e9d8', '#d7dfc8'];
const modules = [
  { bg: '#e9e6db', pieces: [{type:'arc', r:180, color:1}, {type:'arc', r:270, color:1}, {type:'arc', r:90, color:1}, {type:'arc', r:0, color:5}] },
  { bg: '#dfe6d2', pieces: [{type:'arc', r:180, color:0}, {type:'arc', r:270, color:0}, {type:'dot', r:90, color:5}, {type:'arc', r:0, color:0}] },
  { bg: '#f2e4e6', pieces: [{type:'arc', r:0, color:2}, {type:'arc', r:90, color:3}, {type:'arc', r:270, color:3}, {type:'arc', r:180, color:2}] },
  { bg: '#e9e5e8', pieces: [{type:'arc', r:180, color:4}, {type:'dot', r:270, color:5}, {type:'arc', r:90, color:4}, {type:'arc', r:0, color:4}] },
];

export function PuzzleComposition({ compact = false }: { compact?: boolean }) {
  const [rotations, setRotations] = useState([0, 0, 0, 0]);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (compact || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!root.current) return;
        const bounds = root.current.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height)));
        root.current.style.setProperty('--scroll-turn', String(progress));
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); };
  }, [compact]);

  return <div ref={root} className={'puzzle-composition' + (compact ? ' puzzle-compact' : '')} role="group" aria-label="Interactive geometric composition">
    {modules.map((module, index) => <button type="button" key={index}
      className="puzzle-module"
      style={{'--module-bg': module.bg, '--turn': rotations[index] + 'deg', '--module-index': index, '--scroll-direction': index % 2 ? -1 : 1} as CSSProperties}
      aria-label={`Rotate ${['blue', 'sage', 'blush', 'lavender'][index]} puzzle piece`}
      onClick={() => setRotations(prev => prev.map((rotation, i) => i === index ? rotation + 90 : rotation))}>
      <span className="puzzle-module-motion">
        {module.pieces.map((piece, i) => <span className={'puzzle-cell puzzle-' + piece.type} key={i}
          style={{'--piece-color': palette[piece.color], '--piece-angle': piece.r + 'deg','--piece-delay': (index * 100 + i * 75) + 'ms','--start-angle': (piece.r + (i % 2 ? 90 : -90)) + 'deg'} as CSSProperties}><i /></span>)}
      </span>
    </button>)}
  </div>;
}

export function HeroLinks() {
  return <div className="hero-links">
    <a className="hero-link hero-link-work" href="#work"><span><strong>Selected work</strong><small>Estée Lauder · BYOT · PricePilot</small></span><ArrowUpRight size={22} aria-hidden="true"/><i aria-hidden="true"/></a>
    <a className="hero-link hero-link-career" href="#experience"><span><strong>Experience</strong><small>18 years in software engineering</small></span><ArrowUpRight size={22} aria-hidden="true"/><i aria-hidden="true"/></a>
    <a className="hero-link hero-link-about" href="#about"><span><strong>About me</strong><small>From engineering to design</small></span><ArrowUpRight size={22} aria-hidden="true"/><i aria-hidden="true"/></a>
  </div>;
}

const expertise = [
  { title: 'Product design', description: 'I listen to the users involved and collect quantitative and qualtitative research to understand the challenges and then examine `how might we...?` solve them. I practice the double diamond technique to think expansively and contractively. I weigh business requirements with customer feedback to make complex workflows intuitive and delightful.', tone: 'sage', example: 'Research · Wireframing · Prototyping' },
  { title: 'Frontend engineering', description: 'I have more than 15 years of pure frontend engineering experience. I turned designs into working, responsive interfaces with React, TypeScript, CSS and many more. I have developed a sharp eye for details that make an experience feel fast, accessible, and reliable.', tone: 'blue', example: 'React · TypeScript · Performance' },
  { title: 'Interaction & motion', description: 'I enjoy the intersection of visual design and code: the small transitions, playful moments, and considered interactions that give a product personality without getting in the way.', tone: 'blush', example: 'CSS · Motion · Interaction design' },
  { title: 'End-to-end product building', description: 'With BYOT Journal, I brought a voice-first product from idea to launch, then used testing and feedback to refine both the experience and the implementation.', tone: 'ink', example: 'AI-assisted development · Iteration · Deployment' },
];

export function ExpertiseSection() {
  return <section className="home-expertise" aria-labelledby="expertise-heading">
    <div className="home-section-wrap expertise-layout">
      <div className="expertise-intro"><h2 id="expertise-heading">Key <br/>expertise<span>.</span></h2><p>From the first idea to the working experience.</p></div>
      <div className="expertise-stack">
        {expertise.map((item, i) => <article className={`expertise-card expertise-${item.tone}`} style={{'--stack-offset': i} as CSSProperties} key={item.title}>
          <div className="expertise-content"><h3>{item.title}</h3><p>{item.description}</p><span className="expertise-skills">{item.example}</span></div>
          <div className={`expertise-motif motif-${i}`} aria-hidden="true"><span/><span/><span/><span/></div>
        </article>)}
      </div>
    </div>
  </section>;
}

export function HomeExperience() {
  return <section id="experience" className="home-experience home-section-wrap" aria-labelledby="experience-heading">
    <div className="home-experience-intro">
      <h2 id="experience-heading">Experience.</h2>
      <div className="career-years"><strong>18<span>+</span></strong><span>Years in software engineering</span></div>
      <p>A foundation in engineering. A passion for thoughtful design.</p>
      <a className="home-inline-link" href="https://www.linkedin.com/in/evelina-lurye-ux-engineer/" target="_blank" rel="noopener noreferrer">View my LinkedIn <ArrowUpRight size={16}/></a>
      <div className="career-decoration" aria-hidden="true">{[0,1,2,3].map((i)=><i key={i} style={{'--piece-color':palette[i], '--piece-angle': [180,270,90,0][i]+'deg'} as CSSProperties}/>)}</div>
    </div>
    <ol className="home-history">
      {experience.map((item, i) => <li key={item.company} style={{'--history-color':palette[i%palette.length], '--history-rotate': (i*90)+'deg'} as CSSProperties}>
        <i className="history-marker" aria-hidden="true"/>
        <div className="history-item">
          {item.description ? <details>
            <summary><div><h3>{item.company}</h3>{item.role && <p>{item.role}</p>}<div className="history-meta">{[item.period,item.location].filter(Boolean).join(' · ')}</div></div><Plus className="history-plus" size={22} aria-hidden="true"/></summary>
            <div className="history-details"><p>{item.description}</p>{item.caseStudy && <a className="home-inline-link" href={item.caseStudy}>View case study <ArrowUpRight size={14}/></a>}</div>
          </details> : <div><h3>{item.company}</h3>{item.role && <p>{item.role}</p>}<div className="history-meta">{[item.period,item.location].filter(Boolean).join(' · ')}</div></div>}
        </div>
      </li>)}
    </ol>
  </section>;
}

export function GmailMark() {
  return <span className="gmail-mark" aria-hidden="true"><i/><i/><i/><i/><i/></span>;
}
export function ContactSection() {
  return <section id="contact" className="home-contact home-section-wrap" aria-labelledby="contact-heading">
    <h2 id="contact-heading">Let's connect.</h2>
    <div className="home-contact-links">
      <a href="mailto:evelinalurye@gmail.com"><GmailMark/><span>evelinalurye@gmail.com</span></a>
      <a href="https://www.linkedin.com/in/evelina-lurye-ux-engineer/" target="_blank" rel="noopener noreferrer"><span className="linkedin-mark" aria-hidden="true">in</span><span>linkedin.com/in/evelina-lurye-ux-engineer</span></a>
      <a href="https://github.com/elurye" target="_blank" rel="noopener noreferrer"><Github size={23} strokeWidth={1.8} aria-hidden="true"/><span>github.com/elurye</span></a>
    </div>
  </section>;
}

