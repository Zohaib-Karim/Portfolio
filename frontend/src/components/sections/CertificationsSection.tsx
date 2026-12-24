import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck, ExternalLink } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  CERTIFICATION_CATEGORIES,
  certifications,
  type CertificationCategory,
} from '@/data/certifications';

const DEFAULT_VISIBLE_COUNT = 9;

export function CertificationsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<CertificationCategory>('All');
  const [showAll, setShowAll] = useState(false);

  const featuredCerts = useMemo(
    () => certifications.filter((c) => c.featured),
    [],
  );

  const filteredCerts = useMemo(() => {
    if (activeCategory === 'All') return certifications;
    return certifications.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const visibleCerts = useMemo(() => {
    return showAll ? filteredCerts : filteredCerts.slice(0, DEFAULT_VISIBLE_COUNT);
  }, [filteredCerts, showAll]);

  const handleCategoryChange = (cat: CertificationCategory) => {
    setActiveCategory(cat);
    setShowAll(false);
  };

  return (
    <section id="certifications" className="py-14 md:py-20">
      <SectionHeader
        title="Certifications"
        subtitle={`${certifications.length} credentials across data, AI, cloud and development`}
      />

      {/* Featured Row of 6 Larger Badge Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {featuredCerts.map((cert, idx) => {
          const isSecondary = cert.accent === 'secondary';
          return (
            <motion.a
              key={cert.id}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : idx * 0.04 }}
              className={`glass-card flex flex-col justify-between gap-3 rounded-xl p-5 hover:-translate-y-0.5 ${
                isSecondary ? 'border-[#8b5cf6]/30' : 'border-[#22d3ee]/30'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                    isSecondary
                      ? 'bg-[#8b5cf6]/15 text-[var(--accent-secondary-text)]'
                      : 'bg-[#22d3ee]/15 text-[var(--accent-primary-text)]'
                  }`}
                >
                  {cert.issuer}
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {cert.date}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold leading-snug text-[var(--text-main)]">
                {cert.title}
              </h3>

              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {cert.category}
                </span>
                <BadgeCheck
                  className={`h-4 w-4 ${
                    isSecondary
                      ? 'text-[var(--accent-secondary-text)]'
                      : 'text-[var(--accent-primary-text)]'
                  }`}
                />
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* Animated Filter Tabs */}
      <div
        aria-label="Filter certifications by category"
        role="group"
        className="mb-6 flex flex-wrap gap-2"
      >
        {CERTIFICATION_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === 'All'
              ? certifications.length
              : certifications.filter((c) => c.category === category).length;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleCategoryChange(category)}
              className={`relative rounded-lg px-4 py-2 font-mono text-xs font-medium transition-colors duration-200 ${
                isActive
                  ? 'text-[var(--accent-primary-contrast)]'
                  : 'glass-card text-[var(--text-muted)] hover:text-[var(--accent-primary-text)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="cert-tab-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 360, damping: 30 }
                  }
                  className="btn-primary-glow absolute inset-0 rounded-lg"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <span>{category}</span>
                <span className="opacity-75 tabular-nums">({count})</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* 3-Column Compact Grid with Framer Motion Layout Transitions */}
      <motion.div
        layout={!prefersReducedMotion}
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleCerts.map((cert) => (
            <motion.a
              key={cert.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex flex-col justify-between gap-2.5 rounded-xl p-4 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#22d3ee]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-primary-text)]">
                  {cert.issuer}
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {cert.date}
                </span>
              </div>

              <h4 className="text-sm font-medium leading-snug text-[var(--text-main)] transition-colors group-hover:text-[var(--accent-primary-text)]">
                {cert.title}
              </h4>

              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {cert.category}
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-primary-text)] opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Smooth "Show all" Expander */}
      {filteredCerts.length > DEFAULT_VISIBLE_COUNT && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="glass-card rounded-lg px-6 py-2.5 font-mono text-xs font-medium text-[var(--accent-primary-text)] hover:border-[var(--border-glass-hover)]"
          >
            {showAll
              ? 'Show fewer certifications'
              : `Show all ${filteredCerts.length} certifications`}
          </button>
        </div>
      )}
    </section>
  );
}
