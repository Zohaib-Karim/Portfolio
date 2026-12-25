import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';

export function HeroTelemetryShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [projectIndex, setProjectIndex] = useState(() => {
    const index = projects.findIndex((project) => project.featured);
    return index >= 0 ? index : 0;
  });
  const featuredProject = projects[projectIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProjectIndex((index) => (index + 1) % projects.length);
    }, 10_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <aside className="border-l-2 border-[var(--accent-primary)] pl-5 sm:pl-7 lg:col-span-5">
      <p className="mb-3 text-sm font-medium text-[var(--text-muted)]">Selected work</p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={featuredProject.id}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, rotateX: 2 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, rotateX: -2 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.45 }}
        >
          <h2 className="font-display text-2xl font-semibold leading-tight text-[var(--text-main)] sm:text-3xl">
            {featuredProject.title}
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-[var(--text-muted)] sm:text-base">
            {featuredProject.summary}
          </p>
          <a
            href="#projects"
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--accent-primary-text)] underline decoration-[var(--border-glass-hover)] underline-offset-4 hover:decoration-current"
          >
            Explore the project
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </motion.div>
      </AnimatePresence>
    </aside>
  );
}
