interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <header className="mb-7 border-b border-[var(--border-glass)] pb-4">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-main)] md:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">{subtitle}</p>
      )}
    </header>
  );
}
