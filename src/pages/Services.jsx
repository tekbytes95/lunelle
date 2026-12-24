import PageHead from '../components/common/PageHead.jsx';
import Services from '../components/sections/Services.jsx';
import CTA from '../components/sections/CTA.jsx';

export default function Menu() {
  return (
    <>
      <PageHead kicker="A taste of Lunelle" title="Our Menu" text="Explore a selection of delightful creations, thoughtfully prepared to make every visit memorable." />
      <Services heading={false} cta={false} />
      <CTA />
    </>
  );
}
