import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Badge } from '@/components/ui/badge';
import { experiences } from '@/data/experience';

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'cognifyz-2025': true,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 75%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-14 md:py-20">
      <SectionHeader title="Experience" />

      <div ref={containerRef} className="relative pl-6 md:pl-8">
        {/* Static track line */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-0 top-2 w-px bg-[var(--border-subtle)]"
        />
        {/* Scroll-drawn glowing timeline line */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-2 left-0 top-2 w-[2px] -translate-x-[0.5px] origin-top rounded-full bg-gradient-to-b from-[#22d3ee] via-[#8b5cf6] to-[#22d3ee]"
          style={{ scaleY: prefersReducedMotion ? 1 : smoothProgress }}
        />

        <div className="space-y-6">
          {experiences.map((exp, idx) => {
            const isExpanded = Boolean(expandedIds[exp.id]);
            const isHighlighted = Boolean(exp.highlighted);

            return (
              <motion.div
                key={exp.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : idx * 0.04 }}
                className={`glass-card relative rounded-xl p-5 transition-all duration-200 ${
                  isHighlighted ? 'border-[#22d3ee]/45' : ''
                }`}
              >
                {/* Timeline node that pulses when scrolled into view */}
                <motion.span
                  aria-hidden="true"
                  initial={prefersReducedMotion ? undefined : { scale: 0.6, opacity: 0.4 }}
                  whileInView={
                    prefersReducedMotion
                      ? undefined
                      : {
                          scale: [0.85, 1.25, 1],
                          opacity: 1,
                        }
                  }
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5 }}
                  className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full md:-left-[39px] ${
                    isHighlighted
                      ? 'bg-[#22d3ee] shadow-[0_0_12px_#22d3ee]'
                      : 'bg-[var(--text-muted)]'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => toggleExpand(exp.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full flex-col justify-between gap-2 text-left sm:flex-row sm:items-center"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`font-display text-lg font-semibold ${
                        isHighlighted
                          ? 'text-[var(--accent-primary-text)]'
                          : 'text-[var(--text-main)]'
                      }`}
                    >
                      {exp.company} — {exp.role}
                    </h3>
                    <span className="rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-muted)]">
                      {exp.company}
                    </span>
                    {isHighlighted && (
                      <Badge variant="primary" size="sm">
                        Highlighted
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 self-start sm:self-center">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isHighlighted
                          ? 'text-[var(--accent-primary-text)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {exp.period}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[var(--accent-primary-text)]' : ''
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 space-y-3 border-t border-[var(--border-glass)] pt-3">
                        <ul className="space-y-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                          {exp.details.map((line) => (
                            <li key={line} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5">
                          <Badge variant="secondary" size="sm">
                            {exp.type}
                          </Badge>
                          {exp.tags.map((tag) => (
                            <Badge key={tag} variant="neutral" size="sm">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
