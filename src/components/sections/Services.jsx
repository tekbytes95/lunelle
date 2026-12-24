import { menu } from '../../data/services.js';
import SectionHeading from '../common/SectionHeading.jsx';
import RevealImage from '../common/RevealImage.jsx';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';

/** Featured menu: six dishes, each photo unveiling as it scrolls in. */
export default function Services({ heading = true, cta = true }) {
  return (
    <section className="band band-alt" id="featured">
      {heading && (
        <SectionHeading
          align="center"
          kicker="A taste of Lunelle"
          title="Our Featured Menu"
          text="Explore a selection of delightful creations, thoughtfully prepared to make every visit memorable."
        />
      )}
      <div className="dish-grid">
        {menu.map((d, i) => (
          <article key={d.name} className="dish">
            <RevealImage className="dish-img" src={d.img} alt={d.name} delay={(i % 3) * 120} />
            <Reveal className="dish-copy" delay={(i % 3) * 120 + 150}>
              <p className="dish-tag">{d.tag}</p>
              <h3>{d.name}</h3>
              <p>{d.text}</p>
            </Reveal>
          </article>
        ))}
      </div>
      {cta && (
        <Reveal className="center-cta">
          <Button href="#menu" variant="line">View the full menu</Button>
        </Reveal>
      )}
    </section>
  );
}
