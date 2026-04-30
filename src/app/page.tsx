import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Contact } from "@/components/sections/Contact";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { MessageMe } from "@/components/sections/MessageMe";
import { OpenToWork } from "@/components/sections/OpenToWork";
import { Projects } from "@/components/sections/Projects";
import { Resume } from "@/components/sections/Resume";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <div className="min-h-full">
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <Projects />
        <Skills />
        <Resume />
        <OpenToWork />
        <Contact />
        <MessageMe />
      </main>
      <SiteFooter />
    </div>
  );
}
