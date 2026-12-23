import About from '@/components/About';
import Booking from '@/components/Booking';
import Contact from '@/components/Contact';
import CtaBand from '@/components/CtaBand';
import DemoDialog from '@/components/DemoDialog';
import Doctors from '@/components/Doctors';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Hmo from '@/components/Hmo';
import Navbar from '@/components/Navbar';
import NoticeBar from '@/components/NoticeBar';
import Services from '@/components/Services';
import Stats from '@/components/Stats';
import WhyUs from '@/components/WhyUs';

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-primary px-6 py-3 font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:px-6 focus:py-3"
      >
        Skip to content
      </a>
      <NoticeBar />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Stats />
        <About />
        <Services />
        <WhyUs />
        <Doctors />
        <Booking />
        <Hmo />
        <Faq />
        <Contact />
        <CtaBand />
      </main>
      <Footer />
      <DemoDialog />
    </>
  );
}
