import PageHead from '../components/common/PageHead.jsx';
import { Story, Chef } from '../components/sections/About.jsx';
import Features from '../components/sections/Features.jsx';
import CTA from '../components/sections/CTA.jsx';

export default function About() {
  return (
    <>
      <PageHead kicker="About us" title="Our Story" text="Great food, beautiful moments and warm hospitality, all in one place." />
      <Story cta={false} />
      <Chef />
      <Features />
      <CTA />
    </>
  );
}
