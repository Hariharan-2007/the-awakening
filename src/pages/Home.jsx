import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BreakingBanner from '../components/BreakingBanner';
import Stats from '../components/Stats';
import Timeline from '../components/Timeline';
import NewsSection from '../components/NewsSection';
import Gallery from '../components/Gallery';
import PowerTypes from '../components/PowerTypes';
import FAQ from '../components/FAQ';
import About from '../components/About';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BreakingBanner />
      <Stats />
      <Timeline />
      <NewsSection />
      <Gallery />
      <PowerTypes />
      <FAQ />
      <About />
      <Footer />
    </main>
  );
}
