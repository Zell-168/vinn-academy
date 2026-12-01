import React, { useEffect } from 'react';
import { X, Play } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  placeholderLabel: string;
  closeLabel: string;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  placeholderLabel,
  closeLabel,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-card relative w-full max-w-3xl overflow-hidden bg-[#0A0A0A] p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id="story-modal-title" className="text-xl font-bold text-[#FFFFFF] sm:text-2xl">
              {title}
            </h2>
            <p className="mt-1 text-sm text-[#8A8A8A]">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] text-[#FFFFFF] transition-colors hover:border-[#E10600] hover:bg-[#E10600]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Lazy-mounted video embed placeholder */}
        <div className="relative flex aspect-video w-full flex-col items-center justify-center rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] p-6 text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#E10600] bg-[#0A0A0A] text-[#E10600]">
            <Play className="ml-1 h-7 w-7" />
          </div>
          <p className="text-sm font-bold text-[#FFFFFF] sm:text-base">{placeholderLabel}</p>
        </div>
      </div>
    </div>
  );
};
