import SectionHeading from '../common/SectionHeading.jsx';
import RevealImage from '../common/RevealImage.jsx';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';
import story from '../../assets/images/story.jpg';
import chef from '../../assets/images/chef.jpg';

export function Story({ cta = true }) {
  return (
    <section className="band split-band" id="story">
      <div className="duo">
        <RevealImage className="duo-img" src={story} alt="A garden table set with wine glasses among palms at Cafe Lunelle" />
        <div className="duo-copy">
          <SectionHeading kicker="Our story" title="More Than Just A Dining Experience" />
          <Reveal as="p" className="lead" delay={120}>
            Welcome to Cafe Lunelle, a place where great food, beautiful moments and warm hospitality come together.
          </Reveal>
          <Reveal as="p" delay={200}>
            We believe every meal should be memorable. Our passion for quality ingredients, thoughtful preparation and
            welcoming experiences makes every visit special.
          </Reveal>
          {cta && (
            <Reveal delay={280}>
              <Button href="#menu">Explore our menu</Button>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export function Chef() {
  return (
    <section className="band band-alt">
      <div className="duo duo-flip">
        <RevealImage className="duo-img" src={chef} alt="The head chef of Cafe Lunelle holding a plated dessert in the kitchen" />
        <div className="duo-copy">
          <SectionHeading kicker="The person behind the flavours" title="Meet Our Chef" />
          <Reveal as="p" className="duo-role" delay={100}>Our Head Chef</Reveal>
          <Reveal as="p" className="lead" delay={140}>
            Every memorable dish begins with passion, creativity and attention to detail. Our chef brings these values
            into every creation at Cafe Lunelle.
          </Reveal>
          <Reveal as="p" delay={220}>
            From selecting ingredients to the final presentation, every detail reflects our commitment to a wonderful
            dining experience.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
