import Header from '@/components/layout/header';
import Hero from '@/components/sections/hero';
import Marquee from '@/components/sections/marquee';
import PracticeAreas from '@/components/sections/practice-areas';
import About from '@/components/sections/about';
import Pillars from '@/components/sections/pillars';
import Testimonials from '@/components/sections/testimonials';
import Cta from '@/components/sections/cta';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Marquee />
        <PracticeAreas />
        <About />
        <Pillars />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
