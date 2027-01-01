import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenQuote: (category?: string) => void;
}

const NAV_LINKS = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'showcase', label: 'Showcase', href: '#showcase' },
  { id: 'why-us', label: 'Why 4 TECH', href: '#why-us' },
  // { id: 'work', label: 'Work', href: '#work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return window.location.hash.replace('#', '');
    }
    return '';
  });

  useEffect(() => {
    const updateActiveSection = () => {
      setScrolled(window.scrollY > 12);
      const scrollPos = window.scrollY + 140;

      // If near the very top (Hero), clear section highlight
      const firstEl = document.getElementById(NAV_LINKS[0].id);
      if (firstEl && scrollPos < firstEl.offsetTop) {
        setActiveId('');
        return;
      }

      // Check from bottom to top so the deepest matching section wins
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && scrollPos >= el.offsetTop) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('hashchange', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('hashchange', updateActiveSection);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 border-neutral-950 bg-white/95 backdrop-blur-sm transition-shadow duration-200 dark:border-neutral-800 dark:bg-[#090B10]/95 ${
        scrolled
          ? 'shadow-[0_8px_24px_-8px_rgba(10,10,10,0.22)] dark:shadow-[0_8px_24px_-8px_rgba(22,56,255,0.3)]'
          : ''
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={() => setActiveId('')}
          className="focus:outline-none"
        >
          <Logo size="sm" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-[#1638FF] text-white shadow-[-2px_2px_0px_#0a0a0a] dark:shadow-[-2px_2px_0px_#ffffff]'
                    : 'text-neutral-700 hover:bg-neutral-100 hover:text-[#1638FF] dark:text-neutral-300 dark:hover:bg-neutral-800/80 dark:hover:text-[#7C93FF]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center justify-center rounded-lg border-2 border-neutral-950 bg-white p-2 text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white dark:hover:border-[#1638FF]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="shadow-4tech shadow-4tech-hover inline-flex items-center justify-center rounded-lg border-2 border-neutral-950 bg-white p-2 text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border-2 border-neutral-950 p-2 text-neutral-950 dark:border-neutral-700 dark:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t-2 border-neutral-950 bg-white px-4 py-4 dark:border-neutral-800 dark:bg-[#090B10] md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-md border px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider ${
                    isActive
                      ? 'border-neutral-950 bg-[#1638FF] text-white'
                      : 'border-neutral-200 text-neutral-800 hover:border-[#1638FF] hover:text-[#1638FF] dark:border-neutral-800 dark:text-neutral-200'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="shadow-4tech mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
