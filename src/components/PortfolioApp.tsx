"use client";

import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { IntroCurtain } from "@/components/IntroCurtain";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TechMarquee } from "@/components/TechMarquee";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StackSection } from "@/components/StackSection";
import { JourneySection } from "@/components/JourneySection";
import { ContactSection } from "@/components/ContactSection";
import { ResumeModal } from "@/components/ResumeModal";

export function PortfolioApp() {
  const [introDone, setIntroDone] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <IntroCurtain onComplete={handleIntroComplete} />

      <div className="relative min-h-screen bg-[#050914] text-slate-50">
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <Hero
            introDone={introDone}
            onOpenResume={() => setResumeOpen(true)}
          />
          <TechMarquee />
          <ProjectsSection />
          <StackSection />
          <JourneySection />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
