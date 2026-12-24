import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BackToTop } from '@/components/common/BackToTop';
import { CommandPalette } from '@/components/common/CommandPalette';
import { EasterEggConfetti } from '@/components/common/EasterEggConfetti';
import { ThemeProvider } from '@/components/common/ThemeProvider';
import { ToastProvider } from '@/components/common/Toast';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { AboutSection } from '@/components/sections/AboutSection';
import { HeroSection } from '@/components/sections/HeroSection';
import type { ProjectItem } from '@/data/projects';

const SkillsSection = lazy(() =>
  import('@/components/sections/SkillsSection').then((m) => ({ default: m.SkillsSection })),
);
const ProjectsSection = lazy(() =>
  import('@/components/sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection })),
);
const PublicationSection = lazy(() =>
  import('@/components/sections/PublicationSection').then((m) => ({
    default: m.PublicationSection,
  })),
);
const ExperienceSection = lazy(() =>
  import('@/components/sections/ExperienceSection').then((m) => ({ default: m.ExperienceSection })),
);
const CertificationsSection = lazy(() =>
  import('@/components/sections/CertificationsSection').then((m) => ({
    default: m.CertificationsSection,
  })),
);
const EducationSection = lazy(() =>
  import('@/components/sections/EducationSection').then((m) => ({ default: m.EducationSection })),
);
const ContactSection = lazy(() =>
  import('@/components/sections/ContactSection').then((m) => ({ default: m.ContactSection })),
);

function SectionSkeleton({ heightClass = 'min-h-[320px]' }: { heightClass?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`my-16 animate-pulse rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-surface)] md:my-24 ${heightClass}`}
    />
  );
}

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects',
  'publication',
  'experience',
  'certifications',
  'education',
  'contact',
];

function PortfolioContent() {
  const [activeSection, setActiveSection] = useState('hero');
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollMarker = window.scrollY + 180;
      let current = 'hero';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleOpenProjectFromSkill = (project: ProjectItem) => {
    setSelectedProject(project);
  };

  return (
    <div className="relative min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--accent-primary-contrast)]"
      >
        Skip to content
      </a>

      <EasterEggConfetti />

      <Navbar
        activeSection={activeSection}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <main
        id="main-content"
        className="relative z-10 mx-auto max-w-[1152px] px-4 md:px-8"
      >
        <HeroSection />
        <AboutSection />

        <Suspense fallback={<SectionSkeleton heightClass="min-h-[420px]" />}>
          <SkillsSection onOpenProject={handleOpenProjectFromSkill} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton heightClass="min-h-[520px]" />}>
          <ProjectsSection
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
        </Suspense>

        <Suspense fallback={<SectionSkeleton heightClass="min-h-[220px]" />}>
          <PublicationSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton heightClass="min-h-[460px]" />}>
          <ExperienceSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton heightClass="min-h-[540px]" />}>
          <CertificationsSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton heightClass="min-h-[260px]" />}>
          <EducationSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton heightClass="min-h-[380px]" />}>
          <ContactSection />
        </Suspense>
      </main>

      <Footer />
      <BackToTop />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <PortfolioContent />
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
