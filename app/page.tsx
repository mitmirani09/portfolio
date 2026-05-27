import { Hero } from '@/components/sections/Hero';
import { TechStack } from '@/components/sections/TechStack';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { Services } from '@/components/sections/Services';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-950">
        <div id="hero" className="flex flex-col justify-center min-h-screen pt-16"><Hero /></div>
        <div id="stack" className="py-8 md:py-12"><TechStack /></div>
        <div id="projects" className="py-8 md:py-12"><Projects /></div>
        <div id="experience" className="py-8 md:py-12"><Experience /></div>
        <div id="services" className="py-8 md:py-12"><Services /></div>
        <div id="contact" className="py-8 md:py-12 pb-24"><Contact /></div>
      </main>
      <Footer />
    </>
  );
}
