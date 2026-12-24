import { testimonials } from '../../data/services.js';
import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';

export default function Testimonials() {
  return (
    <section className="band band-alt">
      <SectionHeading
        align="center"
        kicker="Words from our guests"
        title="Stories That Make Us Smile"
        text="Every visit creates a memory. Here's what our guests have to say about their Cafe Lunelle experience."
      />
      <div className="quotes">
        {testimonials.map((t, i) => (
          <Reveal as="figure" key={t.name} className="quote" delay={i * 130}>
            <span className="quote-mark" aria-hidden="true">“</span>
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
      <p className="sample-note">Sample reviews from the original site — swap in real guest reviews before launch.</p>
    </section>
  );
}
