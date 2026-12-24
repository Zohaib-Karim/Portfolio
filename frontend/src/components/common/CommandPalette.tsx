import { useEffect } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Copy,
  FileDown,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/common/BrandIcons';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { useTheme } from '@/components/common/ThemeProvider';
import { useToast } from '@/components/common/Toast';
import { PLACEHOLDER_LINKS, profile } from '@/data/profile';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SECTION_ITEMS = [
  { id: 'hero', label: 'Hero / Overview', icon: Home },
  { id: 'about', label: 'About Me & KPIs', icon: User },
  { id: 'skills', label: 'Technical Skills & Radar', icon: Code2 },
  { id: 'projects', label: 'Featured Projects', icon: FolderKanban },
  { id: 'publication', label: 'IEEE Publication', icon: BookOpen },
  { id: 'experience', label: 'Experience Timeline', icon: Briefcase },
  { id: 'certifications', label: 'Certifications Explorer', icon: Award },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'contact', label: 'Contact & Message', icon: Mail },
];

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [onOpenChange, open]);

  const jumpToSection = (id: string) => {
    onOpenChange(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openExternal = (url: string) => {
    onOpenChange(false);
    if (url.startsWith('#')) {
      jumpToSection(url.slice(1));
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast(`Copied ${profile.email} to clipboard`);
    } catch {
      showToast(profile.email, 'info');
    }
  };

  const handleToggleTheme = () => {
    onOpenChange(false);
    toggleTheme();
  };

  const downloadResume = () => {
    onOpenChange(false);
    const link = document.createElement('a');
    link.href = PLACEHOLDER_LINKS.resume;
    link.download = 'Zohaib_Karim_Resume.pdf';
    link.click();
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Jump to section, open link, or run command..." />
      <CommandList>
        <CommandEmpty>No matching commands found.</CommandEmpty>
        <CommandGroup heading="Sections">
          {SECTION_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <CommandItem key={item.id} onSelect={() => jumpToSection(item.id)}>
                <Icon className="h-4 w-4 text-[var(--accent-primary-text)]" />
                <span>{item.label}</span>
                <CommandShortcut>#{item.id}</CommandShortcut>
              </CommandItem>
            );
          })}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={handleCopyEmail}>
            <Copy className="h-4 w-4 text-[var(--accent-primary-text)]" />
            <span>Copy Email Address</span>
            <CommandShortcut>{profile.email}</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={handleToggleTheme}>
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--accent-secondary-text)]" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--accent-secondary-text)]" />
            )}
            <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} Theme</span>
            <CommandShortcut>Theme</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Profiles & Resume">
          <CommandItem onSelect={() => openExternal(PLACEHOLDER_LINKS.github)}>
            <GithubIcon className="h-4 w-4" />
            <span>Open GitHub Profile</span>
            <CommandShortcut>↗</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => openExternal(PLACEHOLDER_LINKS.linkedin)}>
            <LinkedinIcon className="h-4 w-4" />
            <span>Open LinkedIn Profile</span>
            <CommandShortcut>↗</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={downloadResume}>
            <FileDown className="h-4 w-4" />
            <span>Download resume</span>
            <CommandShortcut>PDF</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
