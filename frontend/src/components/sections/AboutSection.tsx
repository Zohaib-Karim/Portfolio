import { motion, useReducedMotion } from 'framer-motion';
import { AnimatedCounter } from '@/components/common/AnimatedCounter';
import { SectionHeader } from '@/components/common/SectionHeader';
import { profile } from '@/data/profile';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="py-14 md:py-20">
      <SectionHeader title="About Me" />

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Portrait in Glowing Frame */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center lg:col-span-4"
        >
          <div className="overflow-hidden rounded-lg border border-[var(--border-glass)] bg-[var(--bg-surface-solid)]">
            <div className="h-72 w-64">
              <img
                src={profile.portraitSrc}
                alt={profile.portraitAlt}
                width={256}
                height={288}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>

        {/* Bio & 4 Animated Counters */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6 lg:col-span-8"
        >
          <p className="text-base leading-relaxed text-[var(--text-muted)] md:text-lg">
            {profile.aboutBioPrefix}{' '}
            <span className="font-medium text-[var(--text-main)]">
              {profile.aboutInstitution}
            </span>{' '}
            {profile.aboutBioSuffix}
          </p>

          <dl className="grid grid-cols-2 gap-x-5 gap-y-4 border-t border-[var(--border-glass)] pt-5 sm:grid-cols-4">
            {profile.stats.map((stat) => {
              const colorClass =
                stat.accent === 'primary'
                  ? 'text-[var(--accent-primary-text)]'
                  : stat.accent === 'secondary'
                    ? 'text-[var(--accent-secondary-text)]'
                    : 'text-[var(--text-main)]';

              return (
                <div
                  key={stat.id}
                  className="min-w-0"
                >
                  <dt className="mb-1 block text-xs text-[var(--text-muted)]">
                    {stat.label}
                  </dt>
                  <AnimatedCounter
                    target={stat.target}
                    decimals={stat.decimals}
                    className={`font-display text-2xl font-semibold leading-8 ${colorClass}`}
                  />
                </div>
              );
            })}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
