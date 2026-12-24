import SplitText from './SplitText.jsx';
import Reveal from './Reveal.jsx';

export default function PageHead({ kicker, title, text }) {
  return (
    <header className="page-head">
      <Reveal as="p" className="sh-kicker">{kicker}</Reveal>
      <SplitText as="h1" text={title} />
      <Reveal className="sh-rule" delay={160} />
      {text && <Reveal as="p" className="page-head-text" delay={200}>{text}</Reveal>}
    </header>
  );
}
