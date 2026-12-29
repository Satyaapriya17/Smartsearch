import React from 'react';
import { MagneticButton } from './MagneticButton';
import type { ResourceType } from '../types';

interface HeaderProps {
  onSelectMode: (mode: ResourceType, focusSearch?: boolean) => void;
  onResetHome: () => void;
  onScrollToResults: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectMode,
  onResetHome,
  onScrollToResults
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#14182D]/90 backdrop-blur-md border-b border-[#F4F1EA]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          className="font-display text-xl font-semibold tracking-tight text-[#F4F1EA] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          SmartSearch
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B6BBCF]"
        >
          <button
            type="button"
            onClick={onResetHome}
            className="hover:text-[#F4F1EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Discover
          </button>
          <button
            type="button"
            onClick={() => onSelectMode('book', false)}
            className="hover:text-[#F4F1EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Books
          </button>
          <button
            type="button"
            onClick={() => onSelectMode('course', false)}
            className="hover:text-[#F4F1EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Courses
          </button>
          <button
            type="button"
            onClick={onScrollToResults}
            className="hover:text-[#F4F1EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Catalogue
          </button>
        </nav>

        {/* Zone 3: One primary action */}
        <div className="flex items-center shrink-0">
          <MagneticButton
            type="button"
            onClick={onScrollToResults}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#F4F1EA] glossy-coral-btn rounded-full whitespace-nowrap shrink-0 cursor-pointer transition-shadow"
          >
            Explore Library
          </MagneticButton>
        </div>
      </div>
    </header>
  );
};
