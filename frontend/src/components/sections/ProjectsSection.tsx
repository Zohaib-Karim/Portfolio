import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import { GithubIcon } from '@/components/common/BrandIcons';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SpotlightCard } from '@/components/common/SpotlightCard';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { projects, type ProjectItem } from '@/data/projects';

interface ProjectsSectionProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

export function ProjectsSection({ selectedProject, onSelectProject }: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [featuredIndex, setFeaturedIndex] = useState(() => {
    const initialIndex = projects.findIndex((project) => project.featured);
    return initialIndex >= 0 ? initialIndex : 0;
  });
  const [isPaused, setIsPaused] = useState(false);
  const featuredProject = projects[featuredIndex];
  const gridProjects = projects.filter((project) => project.id !== featuredProject.id);

  useEffect(() => {
    if (isPaused || selectedProject) return;
    const timer = window.setInterval(() => {
      setFeaturedIndex((index) => (index + 1) % projects.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, selectedProject]);

  return (
    <section id="projects" className="py-14 md:py-20">
      <SectionHeader title="Featured Projects" />

      {/* Rotating featured project */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsPaused(false);
          }
        }}
      >
      <AnimatePresence mode="wait">
      <motion.div
        key={featuredProject.id}
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -18, rotateX: -5 }}
        transition={{ duration: prefersReducedMotion ? 0.15 : 0.5 }}
        className="mb-6"
      >
        <SpotlightCard
          role="button"
          tabIndex={0}
          onClick={() => onSelectProject(featuredProject)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectProject(featuredProject);
            }
          }}
          aria-label={`Open case study for ${featuredProject.title}`}
          className="cursor-pointer border-[#22d3ee]/30 p-6 md:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#22d3ee]/15 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--accent-primary-text)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>FEATURED CASE STUDY</span>
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.01em] text-[var(--text-main)]">
                {featuredProject.title}
              </h3>
              <p className="text-base leading-6 text-[var(--text-muted)]">
                {featuredProject.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {featuredProject.tags.map((tag) => (
                  <Badge key={tag.label} variant={tag.accent} size="sm">
                    {tag.label}
                  </Badge>
                ))}
              </div>
            </div>

            <div
              className="flex shrink-0 flex-wrap items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              {featuredProject.githubUrl && (
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-main)] hover:text-[var(--accent-primary-text)]"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onSelectProject(featuredProject)}
                className="btn-primary-glow inline-flex min-h-11 items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold"
              >
                <span>Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
      </AnimatePresence>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="font-mono text-xs text-[var(--text-muted)]" aria-live="polite">
          {String(featuredIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} · rotates every 6 seconds
        </p>
        <div className="flex gap-1.5" aria-label="Choose featured project">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setFeaturedIndex(index)}
              aria-label={`Show featured project ${index + 1}: ${project.title}`}
              aria-current={index === featuredIndex ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-all ${index === featuredIndex ? 'w-6 bg-[var(--accent-primary)]' : 'w-2.5 bg-[var(--border-glass-hover)] hover:bg-[var(--text-muted)]'}`}
            />
          ))}
        </div>
      </div>
      </div>

      {/* 3-Column Project Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gridProjects.map((project, idx) => {
          const isInProgress = project.status === 'In Progress';
          return (
            <motion.div
              key={project.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : idx * 0.05 }}
              className="h-full"
            >
              <SpotlightCard
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                aria-label={`Open case study for ${project.title}`}
                className="flex h-full flex-col justify-between p-6"
              >
                <div className="flex h-full flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold leading-snug text-[var(--text-main)]">
                        {project.title}
                      </h3>
                      {isInProgress && (
                        <Badge variant="tertiary" size="sm" className="shrink-0">
                          In Progress
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge key={tag.label} variant={tag.accent} size="sm">
                          {tag.label}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div
                    className="flex items-center justify-between gap-3 pt-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary-text)]"
                      aria-label={`View ${project.title} source on GitHub`}
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="font-mono text-[11px] font-medium text-[var(--accent-secondary-text)] hover:underline"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {/* Case Study Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) onSelectProject(null);
        }}
      >
        <DialogContent className="max-h-[88vh] overflow-y-auto p-6 sm:p-8">
          {selectedProject && (
            <div className="space-y-6">
              <DialogHeader className="space-y-2 pr-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={selectedProject.featured ? 'primary' : 'secondary'}>
                    {selectedProject.featured ? 'FEATURED CASE STUDY' : 'PROJECT CASE STUDY'}
                  </Badge>
                  {selectedProject.status === 'In Progress' && (
                    <Badge variant="tertiary">In Progress</Badge>
                  )}
                </div>
                <DialogTitle className="text-2xl">{selectedProject.title}</DialogTitle>
                <DialogDescription className="text-sm leading-relaxed">
                  {selectedProject.summary}
                </DialogDescription>
              </DialogHeader>

              {/* Problem & Approach */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-glass)] p-4">
                  <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary-text)]">
                    Problem
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {selectedProject.caseStudy.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-glass)] p-4">
                  <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary-text)]">
                    Approach
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {selectedProject.caseStudy.approach}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Key Takeaways
                </h4>
                <ul className="space-y-1.5">
                  {selectedProject.caseStudy.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[var(--text-main)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-text)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.caseStudy.techStack.map((tech) => (
                    <Badge key={tech} variant="neutral" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-glass)] pt-4">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-main)] hover:text-[var(--accent-primary-text)]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>View Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
