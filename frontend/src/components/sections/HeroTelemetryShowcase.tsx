import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';

export function HeroTelemetryShowcase() {
  const featuredProject = projects.find((project) => project.featured) ?? projects[0];

  return (
    <aside className="border-l-2 border-[var(--accent-primary)] pl-5 sm:pl-7 lg:col-span-5">
      <p className="mb-3 text-sm font-medium text-[var(--text-muted)]">Selected work</p>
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
    </aside>
  );
}
