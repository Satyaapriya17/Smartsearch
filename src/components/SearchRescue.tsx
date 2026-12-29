import React from 'react';
import { ArrowRight, BookOpen, Compass, GraduationCap, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { ResourceArt } from './ResourceArt';
import { formatLength, formatPrice } from '../utils/searchEngine';
import type { AnyResource, RescueAction, RescuePayload, ResourceType } from '../types';

interface SearchRescueProps {
  mode: ResourceType;
  query: string;
  rescue: RescuePayload;
  onExecuteAction: (action: RescueAction) => void;
  onOpenResource: (item: AnyResource) => void;
}

export const SearchRescue: React.FC<SearchRescueProps> = ({
  mode,
  query,
  rescue,
  onExecuteAction,
  onOpenResource
}) => {
  const modeLabel = mode === 'book' ? 'books' : 'courses';

  const getActionIcon = (action: RescueAction) => {
    if (action.actionType === 'switchMode') {
      return action.targetMode === 'course' ? (
        <GraduationCap className="w-4 h-4 text-[#FF5A4E]" aria-hidden="true" />
      ) : (
        <BookOpen className="w-4 h-4 text-[#FF5A4E]" aria-hidden="true" />
      );
    }
    if (action.actionType === 'resetAll') {
      return <RotateCcw className="w-4 h-4 text-[#FF5A4E]" aria-hidden="true" />;
    }
    if (action.actionType === 'clearQuery') {
      return <Search className="w-4 h-4 text-[#FF5A4E]" aria-hidden="true" />;
    }
    return <SlidersHorizontal className="w-4 h-4 text-[#FF5A4E]" aria-hidden="true" />;
  };

  return (
    <section
      aria-label="No matching results — Search Rescue"
      className="glossy-pearl-card rounded-3xl border border-[#E2DDD2] p-6 sm:p-10 animate-card-reveal"
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#FF5A4E] mb-3">
          <Compass className="w-4 h-4" aria-hidden="true" />
          <span>Search Rescue</span>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#14182D] text-balance leading-tight">
          No {modeLabel} matched every filter
          {query.trim() ? ` for “${query.trim()}”` : ''}.
        </h3>
        <p className="text-sm sm:text-base text-[#5C6074] mt-3 leading-relaxed">
          Try relaxing one constraint below to unlock verified results immediately—or switch between Books and Courses without losing your search.
        </p>
      </div>

      {/* Actionable dynamic recovery buttons */}
      {rescue.actions.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-7">
          {rescue.actions.map((action) => (
            <button
              key={action.id}
              type="button"
              onClick={() => onExecuteAction(action)}
              className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#E2DDD2] hover:border-[#FF5A4E]/60 hover:shadow-[0_12px_28px_-14px_rgba(20,24,45,0.22)] transition-all text-left cursor-pointer"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="mt-0.5 shrink-0">{getActionIcon(action)}</div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#14182D] group-hover:text-[#FF5A4E] transition-colors">
                    {action.label}
                  </p>
                  <p className="text-xs text-[#5C6074] mt-0.5 truncate">{action.detail}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-semibold tabular-nums text-[#14182D]">
                  {action.additionalCount} {action.additionalCount === 1 ? 'match' : 'matches'}
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#8C90A3] group-hover:text-[#FF5A4E] group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Curated alternative recommendations */}
      {rescue.alternativeItems.length > 0 && (
        <div className="mt-9 pt-7 border-t border-[#E2DDD2]">
          <p className="text-xs font-semibold text-[#5C6074] mb-4">
            Closest {modeLabel} you might enjoy instead
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {rescue.alternativeItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenResource(item)}
                className="group flex items-center gap-3.5 p-3 rounded-2xl bg-[#FAF8F3] border border-[#E2DDD2]/80 hover:border-[#14182D]/30 hover:bg-white transition-all text-left cursor-pointer"
              >
                <ResourceArt item={item} size="thumb" className="w-12 h-16" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#14182D] line-clamp-1 group-hover:text-[#FF5A4E] transition-colors">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#5C6074] truncate mt-0.5">
                    {item.creator.split('·')[0].trim()}
                  </p>
                  <p className="text-xs text-[#5C6074] mt-1 tabular-nums">
                    <span className="font-semibold text-[#14182D]">{formatPrice(item.priceInr)}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{formatLength(item)}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
