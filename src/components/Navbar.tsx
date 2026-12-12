import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  onOpenQuote: (category?: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Blueprint', href: '#blueprint' },
  { label: 'Ownership', href: '#ownership' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-neutral-950 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="focus:outline-none">
          <Logo size="sm" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-700 transition-colors hover:text-[#1638FF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => onOpenQuote()}
            className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border-2 border-neutral-950 p-2 text-neutral-950 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t-2 border-neutral-950 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md border border-neutral-200 px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-800 hover:border-[#1638FF] hover:text-[#1638FF]"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="shadow-4tech mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white"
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
