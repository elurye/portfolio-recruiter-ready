import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './hero-background.css';

type Piece = { color: string; rotation: number; opacity?: number; dot?: boolean; interactive?: boolean; };
const art: (Piece | null)[] = [
  {color:'#e2dccf',rotation:180,opacity:.20},
  {color:'#d8e0c7',rotation:270,opacity:.22},
  {color:'#9baeb2',rotation:180,opacity:.63},
  {color:'#b9c99a',rotation:270,opacity:.80},
  {color:'#e5d9ca',rotation:90,opacity:.70,interactive:true},
  {color:'#ded4c7',rotation:0,opacity:.72,interactive:true},
  {color:'#d9c1c5',rotation:90,opacity:.36},
  {color:'#9baeb2',rotation:0,opacity:.55},
  {color:'#a7b5b5',rotation:0,opacity:.65},
  {color:'#edb9c8',rotation:90,opacity:.86,dot:true},
  {color:'#d6babe',rotation:180,interactive:true},
  {color:'#a69ab3',rotation:270,interactive:true},
  {color:'#e3e6d2',rotation:90,opacity:.36},
  {color:'#f1e9d8',rotation:180,opacity:.44},
  {color:'#b9c99a',rotation:90,opacity:.56},
  {color:'#b9c99a',rotation:0,opacity:.75},
  null,
  null,
];

export function HeroBackground() {
  const [turns, setTurns] = useState<Record<number, number>>({});
  const stage = useRef<HTMLDivElement>(null);
  const [departing, setDeparting] = useState(false);
  const departingRef = useRef(false);
  const [wideLayout, setWideLayout] = useState(() => window.matchMedia('(min-width: 761px)').matches);

  useEffect(() => {
    const layout = window.matchMedia('(min-width: 761px)');
    const update = () => setWideLayout(layout.matches);
    layout.addEventListener('change', update);
    return () => layout.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!stage.current) return;
        const hero = stage.current.closest('.home-hero-inner');
        if (!hero) return;
        const rect = hero.getBoundingClientRect();
        // Stay perfectly assembled for the first part of the scroll. Complete
        // the exit before the next section arrives, and scrub it in reverse
        // when the visitor returns to the top.
        const height = Math.max(1, rect.height);
        const progress = preference.matches ? 0 : Math.max(0, Math.min(1, (-rect.top - height * .075) / (height * .58)));
        stage.current.style.setProperty('--hero-scroll', String(progress));
        const nextDeparting = progress > 0;
        if (nextDeparting !== departingRef.current) {
          departingRef.current = nextDeparting;
          setDeparting(nextDeparting);
        }
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    preference.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      preference.removeEventListener('change', update);
    };
  }, []);

  return <div className="hero-background-art" ref={stage} data-departing={departing} role={wideLayout && !departing ? "group" : undefined} aria-label={wideLayout && !departing ? "Interactive geometric background" : undefined} aria-hidden={wideLayout && !departing ? undefined : true}>
    {art.map((piece, index) => {
      if (!piece) return <span key={index} className="hero-bg-empty" aria-hidden="true"/>;
      const column = index % 6;
      const row = Math.floor(index / 6);
      const style = {
        '--piece-fill': piece.color,
        '--piece-turn': (piece.rotation + (turns[index] ?? 0)) + 'deg',
        '--initial-turn': (piece.rotation + (index % 2 ? -90 : 90)) + 'deg',
        '--piece-opacity': piece.opacity ?? 1,
        '--arrival-delay': (index * 55) + 'ms',
        // The last pieces to arrive are the first to lift away.
        '--departure-start': ((15 - index) * .027).toFixed(3),
        '--fly-x': [-145, -95, -48, 48, 95, 145][column] + '%',
        '--fly-y': [-145, -60, 105][row] + '%',
        '--fly-rotation': (index % 2 ? -90 : 90) + 'deg',
      } as CSSProperties;
      const content = <span className="hero-bg-shape"><i/>{piece.dot && <b/>}</span>;
      if (piece.interactive && wideLayout) return (
        <button type="button" className="hero-bg-cell hero-bg-interactive" key={index} style={style} disabled={departing}
          aria-label={`Rotate ${['cream','sand','blush','lavender'][[4,5,10,11].indexOf(index)]} shape`}
          onClick={() => setTurns(previous => ({ ...previous, [index]:(previous[index] ?? 0)+90 }))}>{content}</button>
      );
      return <span className="hero-bg-cell" key={index} style={style} aria-hidden="true">{content}</span>;
    })}
  </div>;
}
