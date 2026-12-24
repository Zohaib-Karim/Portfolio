import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { projects, type ProjectItem } from '@/data/projects';
import { skillCategories } from '@/data/skills';

interface SkillsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function SkillsSection({ onOpenProject }: SkillsSectionProps) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const matchingProjects = selectedSkill
    ? projects.filter((project) =>
        skillCategories.some((category) =>
          category.skills.some(
            (skill) => skill.name === selectedSkill && skill.projectIds.includes(project.id),
          ),
        ),
      )
    : [];

  return (
    <section id="skills" className="py-14 md:py-20">
      <SectionHeader title="Technical skills" />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="mb-5 max-w-xl text-sm leading-6 text-[var(--text-muted)]">
            Select a skill to see which projects list it in their technology stack.
          </p>
          <div className="space-y-7">
            {skillCategories.map((category) => (
              <section key={category.id} aria-labelledby={`skill-${category.id}`}>
                <h3
                  id={`skill-${category.id}`}
                  className="mb-2 font-display text-base font-semibold text-[var(--text-main)]"
                >
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-x-2 gap-y-2">
                  {category.skills.map((skill) => {
                    const isSelected = selectedSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkill(isSelected ? null : skill.name)}
                        aria-pressed={isSelected}
                        className={`min-h-9 rounded-md border px-3 py-1.5 text-sm transition-colors ${
                          isSelected
                            ? 'border-[var(--accent-primary)] bg-[var(--bg-surface-elevated)] text-[var(--accent-primary-text)]'
                            : 'border-[var(--border-glass)] text-[var(--text-muted)] hover:border-[var(--border-glass-hover)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>

        <aside
          aria-live="polite"
          className="border-t border-[var(--border-glass)] pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0"
        >
          <div className="mb-4 flex min-h-8 items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-[var(--text-main)]">
              {selectedSkill ? `Projects using ${selectedSkill}` : 'Project connections'}
            </h3>
            {selectedSkill && (
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Clear selected skill"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-main)]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>

          {!selectedSkill ? (
            <p className="text-sm leading-6 text-[var(--text-muted)]">
              Choose a skill to trace it to a project.
            </p>
          ) : matchingProjects.length ? (
            <ul className="divide-y divide-[var(--border-glass)]">
              {matchingProjects.map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left text-sm font-medium text-[var(--text-main)] hover:text-[var(--accent-primary-text)]"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm leading-6 text-[var(--text-muted)]">
              No listed project uses this skill yet.
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}
