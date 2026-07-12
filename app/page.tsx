import Hero from './components/Hero';
import FxTicker from './components/FxTicker';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import AboutSplit from './components/AboutSplit';
import Security from './components/Security';
import Faq from './components/Faq';
import CtaBanner from './components/CtaBanner';

export default function Home() {
  return (
    <>
      {/* Hook */}
      <Hero />
      <FxTicker />

      {/* Value */}
      <HowItWorks />

      {/* Evidence — matches #features in the navbar */}
      <Features />

      {/* Story */}
      <AboutSplit />

      {/* Trust — matches #security in the navbar */}
      <Security />

      {/* Objection handling — matches #faq in the navbar */}
      <Faq />

      {/* Final CTA */}
      <CtaBanner />
    </>
  );
}
