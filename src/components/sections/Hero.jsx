import { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { cx } from '../../utils/helpers.js';
import Button from '../common/Button.jsx';
import hero from '../../assets/images/hero.jpg';

const DEPTH = 0.3; // how much slower the photo moves than the page
const words = (text, from, cls) =>
  text.split(' ').map((w, i) => (
    <span className={cx('word', cls)} key={w + i}>
      <span style={{ transitionDelay: `${from + i * 90}ms` }}>{w}</span>
    </span>
  ));

export default function Hero() {
  const { introDone } = useApp();
  const section = useRef(null);
  const media = useRef(null);
  const copy = useRef(null);

  // Parallax written straight to the elements once per frame, so it stays smooth on phones.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = section.current?.offsetHeight || window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), h);
      if (media.current) media.current.style.transform = `translate3d(0, ${(y * DEPTH).toFixed(1)}px, 0)`;
      if (copy.current) copy.current.style.opacity = String(Math.max(0, 1 - y / (h * 0.6)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={section} className={cx('hero', introDone && 'is-live')}>
      <div ref={media} className="hero-media">
        <img src={hero} alt="Inside Cafe Lunelle" fetchpriority="high" />
      </div>
      <div className="hero-shade" />

      <div ref={copy} className="hero-copy">
        <p className="hero-kicker">Welcome to Cafe Lunelle</p>
        <h1 className="hero-title">
          <span className="hero-line">{words('A Little Taste of', 350)}</span>
          <span className="hero-line hero-em">{words('Something Special', 710)}</span>
        </h1>
        <p className="hero-sub">Discover a place where beautiful flavours, warm moments, and unforgettable experiences come together.</p>
        <div className="hero-actions">
          <Button href="#menu">Explore our menu</Button>
          <Button href="#events" variant="ghost">View our upcoming events</Button>
        </div>
      </div>

      <a className="hero-cue" href="#about" aria-label="Read our story">
        <span />
      </a>
    </section>
  );
}
