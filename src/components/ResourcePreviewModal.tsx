import React, { useEffect, useRef } from 'react';
import { ExternalLink, X, Check } from 'lucide-react';
import { ResourceArt } from './ResourceArt';
import { MagneticButton } from './MagneticButton';
import { formatLength, formatPrice } from '../utils/searchEngine';
import type { AnyResource } from '../types';

interface ResourcePreviewModalProps {
  item: AnyResource | null;
  reasons: string[];
  onClose: () => void;
}

export const ResourcePreviewModal: React.FC<ResourcePreviewModalProps> = ({
  item,
  reasons,
  onClose
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isBook = item.type === 'book';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close preview"
        onClick={onClose}
        className="absolute inset-0 bg-[#0B0E1D]/68 backdrop-blur-sm animate-backdrop-fade cursor-pointer"
      />

      {/* Slide-over editorial sheet */}
      <div className="relative z-10 w-full max-w-xl h-full bg-[#F4F1EA] text-[#14182D] shadow-[-24px_0_70px_-20px_rgba(7,9,20,0.55)] flex flex-col animate-panel-enter overflow-hidden">
        {/* Top bar */}
        <div className="px-6 py-4 flex items-center justify-between border-b border-[#E2DDD2] bg-[#FAF8F3]/90 backdrop-blur-sm shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#5C6074] font-medium">
            <span>{isBook ? 'Book Preview' : 'Course Preview'}</span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close resource preview"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#14182D] hover:bg-[#E2DDD2]/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto editorial-scroll p-6 sm:p-8 space-y-7">
          {/* Artwork + Core Title Lockup */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div
              className={`w-36 sm:w-40 shrink-0 rounded-xl overflow-hidden shadow-[0_18px_38px_-14px_rgba(20,24,45,0.38)] ${
                isBook ? 'aspect-[3/4]' : 'aspect-[4/3] sm:w-44'
              }`}
            >
              <ResourceArt item={item} size="preview" className="w-full h-full" />
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              {item.editionNote && (
                <p className="text-xs font-medium text-[#FF5A4E]">{item.editionNote}</p>
              )}
              <h2
                id="preview-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium leading-tight text-[#14182D] text-balance"
              >
                {item.title}
              </h2>
              <p className="text-sm font-medium text-[#5C6074]">{item.creator}</p>
              <div className="pt-2 flex items-baseline gap-3">
                <span
                  className={`text-xl font-bold tabular-nums ${
                    item.priceInr === 0 ? 'text-[#FF5A4E]' : 'text-[#14182D]'
                  }`}
                >
                  {formatPrice(item.priceInr)}
                </span>
                <span className="text-xs text-[#5C6074] tabular-nums">
                  {formatLength(item)} · {item.difficulty}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-[#5C6074]">Overview</h3>
            <p className="text-[15px] leading-relaxed text-[#252A42]">{item.description}</p>
          </div>

          {/* Why This Result? */}
          {reasons.length > 0 && (
            <div className="rounded-2xl bg-[#FAF8F3] border border-[#E2DDD2] p-5 space-y-3">
              <h3 className="text-xs font-semibold text-[#FF5A4E]">Why this result?</h3>
              <ul className="space-y-2">
                {reasons.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#14182D]">
                    <Check className="w-4 h-4 text-[#FF5A4E] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Definition list metadata grid */}
          <div>
            <h3 className="text-xs font-semibold text-[#5C6074] mb-3">Resource Details</h3>
            <dl className="divide-y divide-[#E2DDD2] border-t border-b border-[#E2DDD2] text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#5C6074]">Subject</dt>
                <dd className="font-medium text-[#14182D] text-right">{item.category}</dd>
              </div>
              {item.type === 'book' ? (
                <>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C6074]">Genre</dt>
                    <dd className="font-medium text-[#14182D] text-right">{item.genre}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C6074]">Publisher</dt>
                    <dd className="font-medium text-[#14182D] text-right">{item.publisher}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C6074]">Length</dt>
                    <dd className="font-medium text-[#14182D] tabular-nums text-right">
                      {item.pages} pages
                    </dd>
                  </div>
                </>
              ) : (
                <>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C6074]">Platform</dt>
                    <dd className="font-medium text-[#14182D] text-right">{item.platform}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C6074]">Format</dt>
                    <dd className="font-medium text-[#14182D] text-right">{item.format}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C6074]">Duration</dt>
                    <dd className="font-medium text-[#14182D] tabular-nums text-right">
                      {formatLength(item)}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#5C6074]">Certificate</dt>
                    <dd className="font-medium text-[#14182D] text-right">
                      {item.certificateAvailable ? 'Available' : 'Open learning'}
                    </dd>
                  </div>
                </>
              )}
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#5C6074]">Level</dt>
                <dd className="font-medium text-[#14182D] text-right">{item.difficulty}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#5C6074]">Updated / Edition</dt>
                <dd className="font-medium text-[#14182D] tabular-nums text-right">{item.year}</dd>
              </div>
            </dl>
          </div>

          {/* Highlights */}
          <div className="space-y-3 pb-4">
            <h3 className="text-xs font-semibold text-[#5C6074]">
              {isBook ? 'Key Takeaways' : 'What You Will Cover'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#252A42] leading-relaxed">
              {item.highlights.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF5A4E] shrink-0" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky footer CTA */}
        <div className="px-6 py-4 bg-[#FAF8F3] border-t border-[#E2DDD2] flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-medium text-[#5C6074] hover:text-[#14182D] transition-colors cursor-pointer whitespace-nowrap"
          >
            Back to results
          </button>

          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
          >
            <MagneticButton
              type="button"
              className="px-6 py-2.5 rounded-full text-sm font-semibold text-[#F4F1EA] glossy-coral-btn inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>{item.urlLabel}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
          </a>
        </div>
      </div>
    </div>
  );
};
