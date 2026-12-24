import { features } from '../../data/services.js';
import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';

const ICONS = [
  <path key="0" d="M12 21c-4.5-2-7-6-7-10.5C5 6 8 3 12 3s7 3 7 7.5c0 4.5-2.5 8.5-7 10.5Zm0 0V9m0 4 3-3m-3 6-3-3" />,
  <path key="1" d="M7 11a4 4 0 1 1 2.5-7A4 4 0 0 1 17 6a3.5 3.5 0 0 1 0 7v7H7v-9Zm0 5h10" />,
  <path key="2" d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />,
  <path key="3" d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />,
];

export default function Features() {
  return (
    <section className="band feat-band">
      <SectionHeading
        align="center"
        kicker="The Lunelle experience"
        title="Why Choose Cafe Lunelle?"
        text="It's the little things that make every visit special. Discover what makes the Cafe Lunelle experience unique."
      />
      <div className="feat-grid">
        {features.map((f, i) => (
          <Reveal key={f.title} className="feat" delay={i * 110}>
            <span className="feat-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                {ICONS[i]}
              </svg>
            </span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
