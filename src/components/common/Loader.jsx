import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Opening sequence: the Lunelle logo fades in, holds a moment, then the panel lifts away to the hero. */
export default function Loader({ onDone }) {
  const [phase, setPhase] = useState('start'); // start → draw → lift

  useEffect(() => {
    let alive = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    (async () => {
      if (reduce) {
        setPhase('draw');
        await wait(700);
        if (alive) onDone();
        return;
      }
      await wait(250);
      if (!alive) return;
      setPhase('draw'); // the logo fades in softly
      await wait(2400);
      if (!alive) return;
      setPhase('lift');
      await wait(1100);
      if (alive) onDone();
    })();
    return () => {
      alive = false;
    };
  }, [onDone]);

  return (
    <div className={`intro is-${phase}`} aria-label="Cafe Lunelle" role="img">
      <div className="intro-logo">
        <Logo />
      </div>
      <button className="intro-skip" type="button" onClick={onDone}>
        Skip intro
      </button>
    </div>
  );
}
