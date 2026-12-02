import Hero from '@/components/home/Hero';
import AboutIntro from '@/components/home/AboutIntro';
import ImageStrip from '@/components/home/ImageStrip';
import SelectedWork from '@/components/home/SelectedWork';
import Services from '@/components/home/Services';
import Testimonials from '@/components/home/Testimonials';
import FAQ from '@/components/home/FAQ';
import ContactCTA from '@/components/home/ContactCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <ImageStrip />
      <SelectedWork />
      <Services />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </>
  );
}
