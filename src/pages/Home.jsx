import Hero from '../components/sections/Hero.jsx';
import Visit from '../components/sections/Visit.jsx';
import { Story, Chef } from '../components/sections/About.jsx';
import Features from '../components/sections/Features.jsx';
import Services from '../components/sections/Services.jsx';
import Moments from '../components/sections/Moments.jsx';
import Testimonials from '../components/sections/Testimonials.jsx';
import CTA from '../components/sections/CTA.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Chef />
      <Features />
      <Services />
      <Moments />
      <Testimonials />
      <CTA />
      <Visit />
    </>
  );
}
