import type { Metadata } from 'next';
import AboutPage from '@/components/about/AboutPage';
import ContactCTA from '@/components/home/ContactCTA';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Abbas Ali: a designer working across logos, branding, graphics, web and app design.',
};

export default function About() {
  return (
    <>
      <AboutPage />
      <ContactCTA />
    </>
  );
}
