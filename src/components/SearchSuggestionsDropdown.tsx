import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ResourceArt } from './ResourceArt';
import { formatLength, formatPrice } from '../utils/searchEngine';
import type { AnyResource } from '../types';

interface SearchSuggestionsDropdownProps {
  suggestions: AnyResource[];
  activeIndex: number;
  query: string;
  onSelect: (item: AnyResource) => void;
  onHoverIndex: (index: number) => void;
  theme?: 'dark' | 'light';
}

export const SearchSuggestionsDropdown: React.FC<SearchSuggestionsDropdownProps> = ({
  suggestions,
  activeIndex,
  query,
  onSelect,
  onHoverIndex,
  theme = 'light'
}) => {
  if (suggestions.length === 0) {
    if (!query.trim()) return null;
    return (
      <div
        role="listbox"
        aria-label="Search suggestions"
        className={`absolute left-0 right-0 top-[calc(100%+10px)] z-50 rounded-2xl p-4 text-sm animate-fade-slide-up ${
          theme === 'dark'
            ? 'bg-[#1B203B] border border-[#F4F1EA]/12 text-[#B6BBCF] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]'
            : 'bg-[#FAF8F3] border border-[#E2DDD2] text-[#5C6074] shadow-[0_24px_50px_-18px_rgba(20,24,45,0.28)]'
        }`}
      >
        No quick matches for “{query}”. Press Enter to view Search Rescue options.
      </div>
    );
  }

  return (
    <div
      role="listbox"
      aria-label="Search suggestions"
      className={`absolute left-0 right-0 top-[calc(100%+10px)] z-50 rounded-2xl overflow-hidden animate-fade-slide-up ${
        theme === 'dark'
          ? 'bg-[#191E37] border border-[#F4F1EA]/14 shadow-[0_28px_64px_-16px_rgba(4,6,16,0.75)]'
          : 'bg-[#FCFBF7] border border-[#E2DDD2] shadow-[0_28px_56px_-18px_rgba(20,24,45,0.3)]'
      }`}
    >
      <div className="px-4 pt-3 pb-2 flex items-center justify-between text-xs">
        <span className={theme === 'dark' ? 'text-[#B6BBCF]' : 'text-[#5C6074]'}>
          {query.trim() ? 'Matching suggestions' : 'Popular picks'}
        </span>
        <span className={`tabular-nums ${theme === 'dark' ? 'text-[#8F96B0]' : 'text-[#75798C]'}`}>
          {suggestions.length} {suggestions.length === 1 ? 'result' : 'results'}
        </span>
      </div>

      <ul className="divide-y divide-current/8 max-h-[360px] overflow-y-auto editorial-scroll">
        {suggestions.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li key={item.id} role="option" aria-selected={isActive}>
              <button
                type="button"
                onMouseDown={(e) => {
                  // Prevent input blur before selection runs
                  e.preventDefault();
                  onSelect(item);
                }}
                onMouseEnter={() => onHoverIndex(idx)}
                className={`w-full px-4 py-3 flex items-center gap-3.5 text-left transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? isActive
                      ? 'bg-[#252C4E] text-[#F4F1EA]'
                      : 'text-[#F4F1EA] hover:bg-[#222847]'
                    : isActive
                      ? 'bg-[#F0ECE2] text-[#14182D]'
                      : 'text-[#14182D] hover:bg-[#F4F1EA]'
                }`}
              >
                <ResourceArt item={item} size="thumb" />

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold truncate">{item.title}</p>
                  <p
                    className={`text-xs truncate mt-0.5 ${
                      theme === 'dark' ? 'text-[#B6BBCF]' : 'text-[#5C6074]'
                    }`}
                  >
                    {item.creator.split('·')[0].trim()}
                    <span aria-hidden="true"> · </span>
                    <span>{item.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="tabular-nums">{formatLength(item)}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      item.priceInr === 0
                        ? 'text-[#FF5A4E]'
                        : theme === 'dark'
                          ? 'text-[#F4F1EA]'
                          : 'text-[#14182D]'
                    }`}
                  >
                    {formatPrice(item.priceInr)}
                  </span>
                  <ArrowUpRight
                    className={`w-4 h-4 ${
                      isActive ? 'text-[#FF5A4E]' : theme === 'dark' ? 'text-[#7C839E]' : 'text-[#8C90A3]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
