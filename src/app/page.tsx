import Hero from '@/components/sections/Hero/Hero';
import Services from '@/components/sections/Services/Services';
import About from '@/components/sections/About/About';
import Portfolio from '@/components/sections/Portfolio/Portfolio';
import Automation from '@/components/sections/Automation/Automation';
import ProjectAssistant from '@/components/sections/ProjectAssistant/ProjectAssistant';
import Contact from '@/components/sections/Contact/Contact';

// Recheck demo availability on visits after the ISR interval, without a new deploy.
export const revalidate = 60;

export default function Home() {
  return (
    <>
      <Hero />
      <Portfolio />
      <Automation />
      <Services />
      <About />
      <ProjectAssistant />
      <Contact />
    </>
  );
}
