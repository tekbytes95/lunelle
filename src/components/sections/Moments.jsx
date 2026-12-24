import { useRef } from 'react';
import { gallery } from '../../data/services.js';
import SectionHeading from '../common/SectionHeading.jsx';

/** Moments at Lunelle — a swipeable carousel (no pop-up animation on the photos) of photos at their own proportions. */
export default function Moments({ heading = true, items = gallery }) {
  const track = useRef(null);

  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    // move by most of a view; scroll-snap settles on the nearest photo
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.7), behavior: 'smooth' });
  };

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };

  return (
    <section className="band moments-band">
      {heading && (
        <SectionHeading
          align="center"
          kicker="Moments at Lunelle"
          title="A Glimpse Into Our World"
          text="From delicious creations to beautiful spaces, discover the moments that make Cafe Lunelle special."
        />
      )}
      <div className="carousel">
        <div ref={track} className="car-track" tabIndex={0} onKeyDown={onKey} aria-label="Photo gallery, use arrow keys to scroll">
          {items.map((g, i) => (
            <div className="car-slide" key={i}>
              <img className="moment" src={g.img} alt={g.alt} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
            </div>
          ))}
        </div>
        <div className="car-nav">
          <button type="button" className="car-btn" aria-label="Previous photos" onClick={() => go(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className="car-btn" aria-label="Next photos" onClick={() => go(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
