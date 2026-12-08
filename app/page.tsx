import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { DeveloperTerminal } from "@/components/DeveloperTerminal";
import { Experience } from "@/components/Experience";
import { JourneyTimeline } from "@/components/JourneyTimeline";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { PersonalInterests } from "@/components/PersonalInterests";
import { PhotographyJournal } from "@/components/PhotographyJournal";
import { StrengthDiscipline } from "@/components/StrengthDiscipline";
import { PersonalPhilosophy } from "@/components/PersonalPhilosophy";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B1220] text-[#F1F5F9]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <DeveloperTerminal />
        <Experience />
        <JourneyTimeline />
        <Education />
        <Certifications />
        <PersonalInterests />
        <PhotographyJournal />
        <StrengthDiscipline />
        <PersonalPhilosophy />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
