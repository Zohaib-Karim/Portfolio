import { motion, useReducedMotion } from 'framer-motion';
import { SectionHeader } from '@/components/common/SectionHeader';
import { education } from '@/data/education';

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="py-14 md:py-20">
      <SectionHeader title="Education" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {education.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : idx * 0.06 }}
            className={`glass-card space-y-2 rounded-xl p-6 hover:-translate-y-0.5 ${
              item.highlighted ? 'border-[#22d3ee]/35' : ''
            }`}
          >
            <span
              className={`block font-mono text-[11px] font-medium tracking-[0.05em] ${
                item.highlighted
                  ? 'text-[var(--accent-primary-text)]'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              {item.period}
            </span>
            <h3 className="font-display text-lg font-semibold leading-snug text-[var(--text-main)]">
              {item.degree}
            </h3>
            <p className="text-sm text-[var(--text-muted)]">{item.institution}</p>
            {item.scoreLabel && (
              <span
                className={`inline-block pt-2 font-mono text-xl font-semibold tabular-nums ${
                  item.highlighted
                    ? 'text-[var(--accent-primary-text)]'
                    : 'text-[var(--text-main)]'
                }`}
              >
                {item.scoreLabel}
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
