import { PLACEHOLDER_LINKS, profile } from '@/data/profile';

export function Footer() {
  return (
    <footer
      className="mt-12 w-full border-t border-[var(--border-glass)]"
      style={{ backgroundColor: 'var(--footer-bg)' }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:px-8 md:flex-row">
        <p className="text-sm text-[var(--text-muted)]">{profile.footerText}</p>
        <div className="flex items-center gap-6">
          <a
            href={PLACEHOLDER_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--accent-primary-text)]"
          >
            GitHub
          </a>
          <a
            href={PLACEHOLDER_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--accent-primary-text)]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="font-mono text-xs text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--accent-primary-text)]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
