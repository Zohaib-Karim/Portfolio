import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/common/BrandIcons';
import { HeroTelemetryShowcase } from '@/components/sections/HeroTelemetryShowcase';
import { PLACEHOLDER_LINKS, profile } from '@/data/profile';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="grid grid-cols-1 items-start gap-10 border-b border-[var(--border-glass)] pb-14 pt-12 md:pb-20 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-12"
    >
      <div className="space-y-5 lg:col-span-7">
        <motion.p
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-sm font-medium text-[var(--accent-primary-text)]"
        >
          {profile.badge}
        </motion.p>

        <h1 className="font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text-main)] md:text-[56px]">
          {profile.name}
        </h1>

        <p className="font-display text-lg font-medium leading-7 text-[var(--text-muted)] sm:text-xl">
          {profile.fullSubtitle}
        </p>

        <p className="max-w-xl text-base leading-7 text-[var(--text-muted)]">
          {profile.heroSummary}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#projects"
            className="btn-primary-glow inline-flex min-h-11 items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold"
          >
            <span>View projects</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex min-h-11 items-center px-3 py-3 text-sm font-medium text-[var(--text-main)] underline decoration-[var(--border-glass-hover)] underline-offset-4 hover:text-[var(--accent-primary-text)]"
          >
            Contact
          </a>

          <div className="ml-1 flex items-center gap-1">
            <a
              href={PLACEHOLDER_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-primary-text)]"
            >
              <GithubIcon aria-hidden="true" className="h-5 w-5" />
            </a>
            <a
              href={PLACEHOLDER_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-primary-text)]"
            >
              <LinkedinIcon aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <HeroTelemetryShowcase />
    </section>
  );
}
