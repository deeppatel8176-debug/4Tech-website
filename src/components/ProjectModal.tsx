import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProjectForm } from './ProjectForm';

interface ProjectModalProps {
  isOpen: boolean;
  initialCategory?: string;
  onClose: () => void;
}

export function ProjectModal({ isOpen, initialCategory, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-neutral-950/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="shadow-4tech-lg relative w-full max-w-xl overflow-visible rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520] sm:p-6">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer rounded-lg border-2 border-neutral-950 p-1.5 text-neutral-950 hover:bg-neutral-100 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4">
          <div className="mb-1.5 inline-flex items-center gap-2">
            <span className="bg-[#1638FF] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
              4 TECH
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1638FF] dark:text-[#7C93FF]">
              // PROJECT SCOPING
            </span>
          </div>
          <h3 id="modal-title" className="font-display text-xl font-bold text-neutral-950 dark:text-white sm:text-2xl">
            Start Your Build
          </h3>
          <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 sm:text-sm">
            Tell us what you&apos;re building. Every project starts with 100% client-owned infrastructure from Day 1.
          </p>
        </div>

        <ProjectForm
          initialCategory={initialCategory}
          compact
          onSuccessAction={onClose}
          successActionLabel="Back to 4 TECH"
        />
      </div>
    </div>
  );
}
