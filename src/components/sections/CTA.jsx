import SplitText from '../common/SplitText.jsx';
import Reveal from '../common/Reveal.jsx';
import Button from '../common/Button.jsx';

export default function CTA() {
  return (
    <section className="cta">
      <Reveal as="p" className="sh-kicker">We'd love to see you</Reveal>
      <SplitText as="h2" text="Come In For Something Special" />
      <Reveal as="p" delay={160}>A table, a coffee and a warm welcome are waiting at Cafe Lunelle.</Reveal>
      <Reveal className="cta-actions" delay={240}>
        <Button href="#contact" variant="blush">Find us</Button>
        <Button href="#menu" variant="ghost">See the menu</Button>
      </Reveal>
    </section>
  );
}
