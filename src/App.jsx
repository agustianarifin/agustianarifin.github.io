import React, { useState } from "react";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import CursorSpotlight from "./components/CursorSpotlight";
import ExperienceSection from "./components/ExperienceSection";
import ProfileSidebar from "./components/ProfileSidebar";
import ProjectDrawer from "./components/ProjectDrawer";
import ProjectsSection from "./components/ProjectsSection";
import {
  CURATOR_PROFILE,
  EXHIBITS,
  EXPERIENCE_LIST,
  NAV_SECTIONS,
  SKILL_CATEGORIES,
} from "./data/exhibitsData";
import { usePortfolioScroll } from "./hooks/usePortfolioScroll";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const {
    reducedMotion,
    activeSection,
    showBackToTop,
    scrollToSection,
    scrollToTop,
  } = usePortfolioScroll(NAV_SECTIONS, Boolean(selectedProject));

  return (
    <div className="group/spotlight relative min-h-screen bg-[var(--bg-obsidian)] text-[var(--text-primary)] selection:bg-[#0f172a] selection:text-white">
      <a
        href="#tentang"
        onClick={(e) => scrollToSection("tentang", e)}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#0f172a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke Konten Utama
      </a>

      <CursorSpotlight reducedMotion={reducedMotion} />

      <div
        className={`relative z-20 mx-auto max-w-screen-xl px-6 py-12 transition-all duration-420 ease-[cubic-bezier(0.32,0.72,0,1)] md:px-12 md:py-16 lg:px-20 lg:py-0 ${
          selectedProject
            ? "scale-[0.975] opacity-75 blur-[1px]"
            : "scale-100 opacity-100 blur-0"
        }`}
      >
        <div className="lg:flex lg:justify-between lg:gap-12">
          <ProfileSidebar
            profile={CURATOR_PROFILE}
            navSections={NAV_SECTIONS}
            activeSection={activeSection}
            onNavigate={scrollToSection}
          />

          <main id="main-content" className="pt-12 lg:w-[56%] lg:py-20">
            <AboutSection
              skillCategories={SKILL_CATEGORIES}
              onNavigate={scrollToSection}
            />

            <ExperienceSection
              experiences={EXPERIENCE_LIST}
              sampleNotice={CURATOR_PROFILE.sampleNotice}
            />

            <ProjectsSection
              projects={EXHIBITS}
              onSelectProject={setSelectedProject}
            />

            <ContactSection email={CURATOR_PROFILE.email} />
          </main>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Kembali ke bagian atas halaman"
        className={`v4-offset-btn fixed right-6 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-glass-strong)] bg-white text-[var(--text-primary)] shadow-md transition-all duration-300 ${
          showBackToTop && !selectedProject
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>

      <ProjectDrawer
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigateProject={setSelectedProject}
        allProjects={EXHIBITS}
      />
    </div>
  );
}
