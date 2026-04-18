import Image from 'next/image';
import Link from 'next/link';
import Hero from './components/hero';
import Benefits from './components/benefits';
import AboutEbook from './components/about-ebook';
import Testimonials from './components/testimonials';
import CTASection from './components/cta-section';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <Benefits />
      <AboutEbook />
      <Testimonials />
      <CTASection />
    </div>
  );
}
