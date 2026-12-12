import { useState, useEffect } from 'react';
import { X, CheckCircle2, Send } from 'lucide-react';
import { CATEGORY_BLUEPRINTS } from '../data/blueprintData';

interface ProjectModalProps {
  isOpen: boolean;
  initialCategory?: string;
  onClose: () => void;
}

export function ProjectModal({ isOpen, initialCategory, onClose }: ProjectModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState(initialCategory || CATEGORY_BLUEPRINTS[0].name);
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setCompany('');
    setDetails('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-neutral-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="shadow-4tech-lg relative w-full max-w-xl overflow-hidden rounded-2xl border-2 border-neutral-950 bg-white p-5 sm:p-6">
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 cursor-pointer rounded-lg border-2 border-neutral-950 p-1.5 text-neutral-950 hover:bg-neutral-100"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border-2 border-neutral-950 bg-[#1638FF] text-white shadow-4tech">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-display text-2xl font-bold text-neutral-950">
              Blueprint Request Received
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-neutral-600">
              Thanks <span className="font-semibold text-neutral-950">{name}</span>! We&apos;ve logged your{' '}
              <span className="font-mono font-semibold text-[#1638FF]">{category}</span> brief and will reply to{' '}
              <span className="font-semibold text-neutral-950">{email}</span> within 24 hours with a tailored infrastructure &amp; timeline plan.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="shadow-4tech shadow-4tech-hover mt-6 cursor-pointer rounded-lg border-2 border-neutral-950 bg-neutral-950 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white"
            >
              Back to 4 TECH
            </button>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <div className="mb-1.5 inline-flex items-center gap-2">
                <span className="bg-[#1638FF] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                  4 TECH
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1638FF]">
                  // PROJECT SCOPING
                </span>
              </div>
              <h3 id="modal-title" className="font-display text-xl font-bold text-neutral-950 sm:text-2xl">
                Start Your Build
              </h3>
              <p className="mt-0.5 text-xs text-neutral-600 sm:text-sm">
                Tell us what you&apos;re building. Every project starts with 100% client-owned infrastructure from Day 1.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2.5 text-sm focus:border-[#1638FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2.5 text-sm focus:border-[#1638FF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800">
                    Company / Brand
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2.5 text-sm focus:border-[#1638FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800">
                    Project Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-[#1638FF] focus:outline-none"
                  >
                    {CATEGORY_BLUEPRINTS.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.code} — {c.name} ({c.timeline})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800">
                  Project Goals &amp; Key Features *
                </label>
                <textarea
                  required
                  rows={2}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe your website, mobile app, or SaaS idea, target launch date, and key integrations..."
                  className="w-full resize-none overflow-hidden rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2 text-sm focus:border-[#1638FF] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="shadow-4tech shadow-4tech-hover inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white"
              >
                Request Architecture &amp; Quote
                <Send className="h-4 w-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
