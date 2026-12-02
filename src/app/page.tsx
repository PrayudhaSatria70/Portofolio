import { About } from "@/components/About";
import { AttackMapBackground } from "@/components/AttackMapBackground";
import { Contact } from "@/components/Contact";
import { CTA } from "@/components/CTA";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowIWork } from "@/components/HowIWork";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";

export default function Home() {
  return (
    <>
      <AttackMapBackground />
      <Nav />
      <main>
        <Hero />
        <TechStack />
        <Projects />
        <HowIWork />
        <Experience />
        <About />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
