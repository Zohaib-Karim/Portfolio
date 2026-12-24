import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, FileText } from 'lucide-react';
import { MagneticWrap } from '@/components/common/MagneticButton';
import { SectionHeader } from '@/components/common/SectionHeader';
import { profile } from '@/data/profile';

export function PublicationSection() {
  const prefersReducedMotion = useReducedMotion();
  const { publication } = profile;

  return (
    <section id="publication" className="py-14 md:py-20">
      <SectionHeader title="Publication" />

      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="glass-card flex flex-col justify-between gap-6 rounded-xl border-[#8b5cf6]/35 p-6 md:flex-row md:items-center md:p-8"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#8b5cf6]/15 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--accent-secondary-text)]">
            <FileText className="h-3.5 w-3.5" />
            <span>{publication.badge}</span>
          </div>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-main)]">
            {publication.title}
          </h3>
          <p className="max-w-2xl text-base leading-6 text-[var(--text-muted)]">
            {publication.description}
          </p>
        </div>

        <MagneticWrap className="shrink-0">
          <a
            href={publication.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-glow inline-flex items-center gap-2 rounded-lg px-5 py-3 font-mono text-xs font-semibold"
          >
            <span>Read Paper</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </MagneticWrap>
      </motion.div>
    </section>
  );
}
