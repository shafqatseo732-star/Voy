import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BrandIntroduction from '@/components/BrandIntroduction';
import Collections from '@/components/Collections';
import FeaturedLooks from '@/components/FeaturedLooks';
import Gallery from '@/components/Gallery';
import WhyChooseUs from '@/components/WhyChooseUs';
import VisitUs from '@/components/VisitUs';
import WhatsAppCTA from '@/components/WhatsAppCTA';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import StickyWhatsAppFloat from '@/components/StickyWhatsAppFloat';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1C1B1A] relative selection:bg-[#E8E2D9] selection:text-[#1C1B1A]">
      <Navbar />
      <Hero />
      <BrandIntroduction />
      <Collections />
      <FeaturedLooks />
      <Gallery />
      <WhyChooseUs />
      <VisitUs />
      <WhatsAppCTA />
      <Contact />
      <Footer />
      <StickyWhatsAppFloat />
    </main>
  );
}
