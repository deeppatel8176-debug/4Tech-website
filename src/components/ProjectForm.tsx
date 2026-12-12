import { useState, useEffect } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { CATEGORY_BLUEPRINTS } from '../data/blueprintData';

interface ProjectFormProps {
  initialCategory?: string;
  compact?: boolean;
  onSuccessAction?: () => void;
  successActionLabel?: string;
}

export function ProjectForm({
  initialCategory,
  compact = false,
  onSuccessAction,
  successActionLabel = 'Send Another Inquiry',
}: ProjectFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState(initialCategory || CATEGORY_BLUEPRINTS[0].name);
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setCompany('');
    setBrief('');
    onSuccessAction?.();
  };

  const inputClass =
    'w-full rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#1638FF] focus:outline-none dark:border-neutral-700 dark:bg-[#090B10] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#4D6BFF]';

  if (submitted) {
    return (
      <div className="py-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border-2 border-neutral-950 bg-[#1638FF] text-white shadow-4tech dark:border-white/80">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
          Blueprint Request Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Thanks <span className="font-semibold text-neutral-950 dark:text-white">{name}</span>! We&apos;ve logged your{' '}
          <span className="font-mono font-semibold text-[#1638FF] dark:text-[#7C93FF]">{category}</span> brief and will reply to{' '}
          <span className="font-semibold text-neutral-950 dark:text-white">{email}</span> within 24 hours with a tailored infrastructure &amp; timeline plan.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="shadow-4tech shadow-4tech-hover mt-6 cursor-pointer rounded-lg border-2 border-neutral-950 bg-neutral-950 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-neutral-700 dark:bg-[#1638FF]"
        >
          {successActionLabel}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-3' : 'space-y-4'}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300">
            Work Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300">
            Company / Brand
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300">
            Project Category *
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${inputClass} font-medium`}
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
        <label className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300">
          Project Brief *
        </label>
        <textarea
          required
          rows={compact ? 2 : 3}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Describe your website, mobile app, portfolio, or SaaS idea, target launch date, and key integrations..."
          className={`${inputClass} py-2 ${compact ? 'resize-none overflow-hidden' : ''}`}
        />
      </div>

      <button
        type="submit"
        className="shadow-4tech shadow-4tech-hover inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80 sm:text-sm"
      >
        Request Architecture &amp; Quote
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
