import { useState, useEffect, useRef, useId } from 'react';
import { CheckCircle2, Send, Loader2, AlertCircle, ChevronDown, Check } from 'lucide-react';
import { resolveCategoryBlueprint } from '../data/blueprintData';
import { recordProjectEnquiry, useSiteContent } from '../data/siteStore';

interface ProjectFormProps {
  initialCategory?: string;
  selectionSeq?: number;
  compact?: boolean;
  onSuccessAction?: () => void;
  successActionLabel?: string;
}

export function ProjectForm({
  initialCategory,
  selectionSeq = 0,
  compact = false,
  onSuccessAction,
  successActionLabel = 'Send Another Inquiry',
}: ProjectFormProps) {
  const formId = useId();
  const nameId = `${formId}-name`;
  const emailId = `${formId}-email`;
  const companyId = `${formId}-company`;
  const categoryLabelId = `${formId}-category-label`;
  const categoryButtonId = `${formId}-category-btn`;
  const briefId = `${formId}-brief`;

  const { content } = useSiteContent();
  const categories = content.categories;
  const enquiryEmail = content.settings.enquiryEmail;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState(
    () => resolveCategoryBlueprint(initialCategory, categories).name
  );
  const [prevSync, setPrevSync] = useState({ initialCategory, selectionSeq });
  if (
    prevSync.initialCategory !== initialCategory ||
    prevSync.selectionSeq !== selectionSeq
  ) {
    setPrevSync({ initialCategory, selectionSeq });
    setCategory(resolveCategoryBlueprint(initialCategory, categories).name);
  }
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [brief, setBrief] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const selectedBlueprint = resolveCategoryBlueprint(category, categories);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }
    setSubmitting(true);
    setError(null);

    let emailSent = false;
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${enquiryEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          company: company || 'Not specified',
          category,
          message: brief,
          _subject: `New 4 TECH Enquiry: ${category} — ${name}`,
          _replyto: email,
          _template: 'table',
          _honey: honeypot,
          _captcha: 'false',
        }),
      });

      if (response.ok) {
        const result = (await response.json().catch(() => null)) as
          | { success?: boolean | string }
          | null;
        emailSent =
          !result || result.success === true || result.success === 'true';
      }
    } catch {
      emailSent = false;
    }

    let savedToDb = false;
    try {
      await recordProjectEnquiry({
        name: name.trim(),
        email: email.trim(),
        company: company.trim() || 'Not specified',
        category,
        brief: brief.trim(),
        delivery: emailSent ? 'sent' : 'failed',
      });
      savedToDb = true;
    } catch (dbErr) {
      console.error('Failed to save enquiry to Supabase:', dbErr);
    }

    if (savedToDb || emailSent) {
      setSubmitted(true);
    } else {
      setError(
        `Could not send automatically. Please email us directly at ${enquiryEmail}.`
      );
    }
    setSubmitting(false);
  };

  const handleReset = () => {
    setSubmitted(false);
    setError(null);
    setName('');
    setEmail('');
    setCompany('');
    setBrief('');
    setHoneypot('');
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
          Enquiry Sent to 4 TECH
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Thanks <span className="font-semibold text-neutral-950 dark:text-white">{name}</span>! Your{' '}
          <span className="font-mono font-semibold text-[#1638FF] dark:text-[#7C93FF]">{category}</span> details have been sent to our team. We&apos;ll reply to{' '}
          <span className="font-semibold text-neutral-950 dark:text-white">{email}</span> within 24 hours with a tailored project plan and quote.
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
      <input
        type="text"
        name="_honey"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={nameId}
            className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300"
          >
            Full Name *
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor={emailId}
            className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300"
          >
            Work Email *
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={companyId}
            className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300"
          >
            Company / Brand
          </label>
          <input
            id={companyId}
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className={inputClass}
          />
        </div>
        <div ref={dropdownRef} className="relative">
          <input type="hidden" name="category" value={category} />
          <label
            id={categoryLabelId}
            htmlFor={categoryButtonId}
            className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300"
          >
            Project Category *
          </label>
          <button
            id={categoryButtonId}
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            aria-labelledby={`${categoryLabelId} ${categoryButtonId}`}
            className={`${inputClass} flex cursor-pointer items-center justify-between gap-2 text-left font-medium`}
          >
            <span className="truncate">
              {selectedBlueprint.shortName} ({selectedBlueprint.timeline})
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-neutral-600 transition-transform dark:text-neutral-400 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {dropdownOpen && (
            <ul
              role="listbox"
              aria-labelledby={categoryLabelId}
              className="shadow-4tech absolute right-0 left-0 z-30 mt-1.5 max-h-52 w-full overflow-y-auto rounded-lg border-2 border-neutral-950 bg-white py-1 dark:border-neutral-700 dark:bg-[#090B10]"
            >
              {categories.map((c) => {
                const isSelected = c.name === category;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        setCategory(c.name);
                        setDropdownOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs transition-colors sm:text-sm ${
                        isSelected
                          ? 'bg-[#1638FF] font-semibold text-white'
                          : 'text-neutral-900 hover:bg-[#EEF2FF] dark:text-neutral-200 dark:hover:bg-[#161C2B]'
                      }`}
                    >
                      <span className="leading-snug">
                        {c.name}{' '}
                        <span
                          className={`font-mono text-[11px] ${
                            isSelected ? 'text-white/80' : 'text-neutral-500 dark:text-neutral-400'
                          }`}
                        >
                          ({c.timeline})
                        </span>
                      </span>
                      {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={briefId}
          className="mb-1 block font-mono text-xs font-semibold uppercase text-neutral-800 dark:text-neutral-300"
        >
          Project Brief *
        </label>
        <textarea
          id={briefId}
          name="brief"
          required
          rows={compact ? 2 : 3}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Describe your website, mobile app, SaaS, marketing (Hype Social), or video/branding project and goals..."
          className={`${inputClass} py-2 ${compact ? 'resize-none overflow-hidden' : ''}`}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border-2 border-red-600 bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            {error}{' '}
            <a href={`mailto:${enquiryEmail}`} className="font-bold underline">
              Open Email App
            </a>
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="shadow-4tech shadow-4tech-hover inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white disabled:cursor-not-allowed disabled:opacity-70 dark:border-white/80 sm:text-sm"
      >
        {submitting ? (
          <>
            Sending Enquiry...
            <Loader2 className="h-4 w-4 animate-spin" />
          </>
        ) : (
          <>
            Request Architecture &amp; Quote
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
