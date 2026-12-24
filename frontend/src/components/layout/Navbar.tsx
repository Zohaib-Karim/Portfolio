import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Command as CommandIcon, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/components/common/ThemeProvider';
import { PLACEHOLDER_LINKS, profile } from '@/data/profile';

interface NavbarProps {
  activeSection: string;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, onOpenCommandPalette }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMac] = useState(() =>
    typeof navigator !== 'undefined' && navigator.platform.toUpperCase().includes('MAC'),
  );

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-[var(--border-glass)] transition-colors duration-200"
      style={{ backgroundColor: 'var(--header-bg)' }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <a
          href="#hero"
          className="font-display text-xl font-bold tracking-tight text-[var(--text-main)] transition-opacity hover:text-[var(--accent-primary-text)]"
        >
          {profile.brandMark}
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex min-h-11 items-center pb-1 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--accent-primary-text)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--accent-primary-text)]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 380, damping: 32 }
                    }
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[var(--accent-primary)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Trailing Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-1.5 rounded-lg border border-[var(--border-glass)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-glass-hover)] hover:text-[var(--accent-primary-text)] sm:inline-flex"
          >
            <CommandIcon className="h-3 w-3" />
            <span>{isMac ? '⌘ K' : 'Ctrl K'}</span>
          </button>

          <button
            type="button"
            onClick={handleThemeClick}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors duration-200 hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-primary-text)]"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <a
            href={PLACEHOLDER_LINKS.resume}
            download="Zohaib_Karim_Resume.pdf"
            className="btn-primary-glow inline-flex min-h-11 items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-semibold sm:px-4"
          >
            <span>Resume</span>
            <Download className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary-text)] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Smooth Slide-In Mobile Menu Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              aria-label="Mobile Navigation"
              initial={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed right-0 top-0 z-[60] flex h-dvh w-72 flex-col justify-between border-l border-[var(--border-glass)] bg-[var(--bg-surface-solid)] p-6 shadow-2xl md:hidden"
            >
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-display text-lg font-bold text-[var(--accent-primary-text)]">
                    {profile.brandMark}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="rounded-lg p-2 text-[var(--text-muted)] hover:text-[var(--accent-primary-text)]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="flex flex-col gap-2">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={() => setMobileOpen(false)}
                        className={`rounded-lg px-3 py-2.5 font-mono text-sm transition-colors ${
                          isActive
                            ? 'bg-[var(--accent-primary)]/12 text-[var(--accent-primary-text)]'
                            : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[var(--border-glass)] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="flex w-full items-center justify-between rounded-lg border border-[var(--border-glass)] px-3 py-2 font-mono text-xs text-[var(--text-muted)]"
                >
                  <span>Command Palette</span>
                  <span>Ctrl K</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
