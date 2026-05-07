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
        <div id="hero" className="flex flex-col justify-center min-h-screen"><Hero /></div>
        <div id="stack"><TechStack /></div>
        <div id="projects"><Projects /></div>
        <div id="experience"><Experience /></div>
        <div id="services"><Services /></div>
        <div id="contact"><Contact /></div>
      </main>
      <Footer />
    </>
  );
}
