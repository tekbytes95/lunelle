import { useEffect, useRef, useState } from 'react';

/** Swipeable photo set for an event that has happened: arrows, keys and a count. */
export default function PhotoCarousel({ photos, title }) {
  const track = useRef(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setI(Math.round(el.scrollLeft / Math.max(1, el.clientWidth))));
    };
    el.addEventListener('scroll', on, { passive: true });
    return () => { el.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);

  const go = (n) => {
    const el = track.current;
    if (!el) return;
    const to = Math.max(0, Math.min(photos.length - 1, n));
    el.scrollTo({ left: to * el.clientWidth, behavior: 'smooth' });
  };

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  };

  if (photos.length < 2) return <img className="pc-single" src={photos[0]} alt={title} />;

  return (
    <div className="pc">
      <div ref={track} className="pc-track" tabIndex={0} onKeyDown={onKey} aria-label={`${title} — ${photos.length} photos, use arrow keys`}>
        {photos.map((src, n) => (
          <img key={n} src={src} alt={`${title}, photo ${n + 1} of ${photos.length}`} loading="lazy" decoding="async" />
        ))}
      </div>
      <button type="button" className="pc-btn pc-prev" aria-label="Previous photo" disabled={i === 0} onClick={() => go(i - 1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" className="pc-btn pc-next" aria-label="Next photo" disabled={i >= photos.length - 1} onClick={() => go(i + 1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
      <span className="pc-count" aria-hidden="true">{i + 1} / {photos.length}</span>
    </div>
  );
}
