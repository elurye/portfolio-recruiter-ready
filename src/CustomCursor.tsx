import { useEffect, useRef } from 'react';
import './custom-cursor.css';

const nativeTargets = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], iframe, video[controls], [draggable="true"], dialog, :disabled, [aria-disabled="true"]';
const interactiveTargets = 'a[href], button, summary, label[for], [role="button"], [role="link"], [role="tab"], [role="checkbox"], [role="switch"]';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    // A custom pointer is an enhancement, never a requirement for navigation.
    const preference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const root = document.documentElement;
    let position: { x: number; y: number; target: Element | null } | null = null;
    let frame = 0;
    let shown = false;

    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      shown = false;
      position = null;
      root.classList.remove('portfolio-cursor-active');
      cursor.removeAttribute('data-visible');
      cursor.removeAttribute('data-pressed');
    };

    const draw = () => {
      frame = 0;
      if (!position || !preference.matches) return;
      const { x, y, target } = position;
      if (!target || target.closest(nativeTargets) || document.querySelector(':modal')) {
        root.classList.remove('portfolio-cursor-active');
        cursor.removeAttribute('data-visible');
        cursor.removeAttribute('data-pressed');
        shown = false;
        return;
      }
      cursor.style.transform = `translate3d(${x}px,${y}px,0)`;
      cursor.dataset.kind = target.closest(interactiveTargets) ? 'interactive' : 'default';
      cursor.dataset.visible = 'true';
      root.classList.add('portfolio-cursor-active');
      shown = true;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      if (!preference.matches || event.pointerType !== 'mouse' || document.hidden) {
        hide();
        return;
      }
      position = { x: event.clientX, y: event.clientY, target: event.target instanceof Element ? event.target : null };
      // Restore the normal cursor immediately over native text-entry controls.
      if (position.target?.closest(nativeTargets)) {
        hide();
        return;
      }
      schedule();
    };
    const press = (event: PointerEvent) => {
      if (shown && event.pointerType === 'mouse') cursor.dataset.pressed = 'true';
    };
    const release = () => cursor.removeAttribute('data-pressed');
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) hide(); };
    const onScroll = () => {
      if (!position || !shown) return;
      position.target = document.elementFromPoint(position.x, position.y);
      schedule();
    };
    const onVisibility = () => { if (document.hidden) hide(); };
    const onPreference = () => { if (!preference.matches) hide(); };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', move, { passive: true });
    window.addEventListener('pointerout', leave, { passive: true });
    window.addEventListener('pointerdown', press, { passive: true });
    window.addEventListener('pointerup', release, { passive: true });
    window.addEventListener('pointercancel', hide);
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('blur', hide);
    window.addEventListener('pagehide', hide);
    document.addEventListener('visibilitychange', onVisibility);
    preference.addEventListener('change', onPreference);

    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', move);
      window.removeEventListener('pointerout', leave);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', hide);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('blur', hide);
      window.removeEventListener('pagehide', hide);
      document.removeEventListener('visibilitychange', onVisibility);
      preference.removeEventListener('change', onPreference);
    };
  }, []);

  return <div ref={cursorRef} className="portfolio-cursor" aria-hidden="true">
    <span className="portfolio-cursor-hand" />
  </div>;
}
