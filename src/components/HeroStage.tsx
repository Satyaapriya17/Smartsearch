import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, GraduationCap, Lock, Search, X } from 'lucide-react';
import {
  BOOKS_CATALOGUE,
  COURSES_CATALOGUE,
  QUICK_PROMPTS
} from '../data/catalogue';
import { SearchSuggestionsDropdown } from './SearchSuggestionsDropdown';
import { Hero3DStage } from './Hero3DStage';
import { MagneticButton } from './MagneticButton';
import { getLiveSuggestions } from '../utils/searchEngine';
import type { AnyResource, ResourceType } from '../types';

interface HeroStageProps {
  mode: ResourceType | null;
  query: string;
  isLiveMode: boolean;
  onSelectMode: (mode: ResourceType, focusSearch?: boolean) => void;
  onQueryChange: (q: string) => void;
  onSubmitSearch: (q?: string) => void;
  onSelectSuggestion: (item: AnyResource) => void;
  onOpenPreview: (item: AnyResource) => void;
}

export const HeroStage: React.FC<HeroStageProps> = ({
  mode,
  query,
  isLiveMode,
  onSelectMode,
  onQueryChange,
  onSubmitSearch,
  onSelectSuggestion,
  onOpenPreview
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);

  const suggestions = mode ? getLiveSuggestions(mode, query, 5) : [];

  // Smoothly auto-focus the search input right after user picks Books or Courses
  useEffect(() => {
    if (mode && !isLiveMode) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [mode, isLiveMode]);

  // Close suggestions dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setFocused(false);
        setActiveSuggestion(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!mode) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveSuggestion((prev) => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveSuggestion((prev) => Math.max(prev - 1, -1));
    } else if (e.key === 'Escape') {
      setFocused(false);
      setActiveSuggestion(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeSuggestion >= 0 && suggestions[activeSuggestion]) {
        onSelectSuggestion(suggestions[activeSuggestion]);
        setFocused(false);
      } else {
        setFocused(false);
        onSubmitSearch(query);
      }
    }
  };

  const showDropdown = Boolean(mode) && focused && (query.trim().length > 0 || suggestions.length > 0);

  return (
    <section
      aria-label="Discover Books and Courses"
      className="relative studio-navy-bg overflow-x-clip border-b border-[#F4F1EA]/8"
    >
      <div
        className={`max-w-7xl mx-auto px-5 sm:px-8 transition-all duration-500 ease-out ${
          isLiveMode ? 'py-10 lg:py-12' : 'py-12 sm:py-16 lg:py-20'
        }`}
      >
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center ${
            isLiveMode ? 'lg:grid-cols-1 max-w-4xl mx-auto' : ''
          }`}
        >
          {/* Left Interactive Editorial Column */}
          <div className={`${isLiveMode ? 'w-full' : 'lg:col-span-6'} space-y-7 relative z-20`}>
            {!isLiveMode ? (
              <div className="space-y-4">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.02em] leading-[1.08] text-[#F4F1EA] text-balance">
                  Discover every kind of book and course in one place.
                </h1>
                <p className="text-[15px] sm:text-base text-[#B6BBCF] leading-relaxed max-w-xl">
                  From fiction, science, and biography to languages, music, wellness, and coding—pick a format, type naturally, and see why each result fits you.
                </p>
              </div>
            ) : (
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#F4F1EA]">
                    {mode === 'course' ? 'Courses Discovery' : 'Books Discovery'}
                  </h1>
                  <p className="text-sm text-[#B6BBCF] mt-1">
                    Live search powered by natural language rules &amp; Search DNA filters.
                  </p>
                </div>
              </div>
            )}

            {/* Step 1: Prominent Books / Courses Mode Selector */}
            <div className="space-y-2.5">
              {!isLiveMode && (
                <p className="text-xs font-medium text-[#B6BBCF]">
                  {mode ? 'Selected format — switch anytime' : 'Step 1 · Choose what you want to discover'}
                </p>
              )}
              <div
                className="grid grid-cols-2 gap-3.5 max-w-md"
                role="radiogroup"
                aria-label="Choose resource type"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'book'}
                  onClick={() => onSelectMode('book', true)}
                  className={`group relative rounded-2xl p-4 text-left transition-all duration-200 cursor-pointer flex items-center gap-3.5 ${
                    mode === 'book'
                      ? 'bg-[#F4F1EA] text-[#14182D] shadow-[0_18px_38px_-12px_rgba(255,90,78,0.35),inset_0_1px_0_rgba(255,255,255,0.95)] ring-2 ring-[#FF5A4E]'
                      : 'glossy-navy-panel text-[#F4F1EA] border border-[#F4F1EA]/12 hover:border-[#F4F1EA]/30 hover:-translate-y-0.5'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      mode === 'book'
                        ? 'bg-[#FF5A4E] text-[#F4F1EA]'
                        : 'bg-[#F4F1EA]/10 text-[#F4F1EA] group-hover:bg-[#FF5A4E]/20'
                    }`}
                  >
                    <BookOpen className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold whitespace-nowrap">Books</span>
                    <span
                      className={`block text-xs tabular-nums whitespace-nowrap ${
                        mode === 'book' ? 'text-[#5C6074]' : 'text-[#9DA4BE]'
                      }`}
                    >
                      {BOOKS_CATALOGUE.length} curated
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'course'}
                  onClick={() => onSelectMode('course', true)}
                  className={`group relative rounded-2xl p-4 text-left transition-all duration-200 cursor-pointer flex items-center gap-3.5 ${
                    mode === 'course'
                      ? 'bg-[#F4F1EA] text-[#14182D] shadow-[0_18px_38px_-12px_rgba(255,90,78,0.35),inset_0_1px_0_rgba(255,255,255,0.95)] ring-2 ring-[#FF5A4E]'
                      : 'glossy-navy-panel text-[#F4F1EA] border border-[#F4F1EA]/12 hover:border-[#F4F1EA]/30 hover:-translate-y-0.5'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      mode === 'course'
                        ? 'bg-[#FF5A4E] text-[#F4F1EA]'
                        : 'bg-[#F4F1EA]/10 text-[#F4F1EA] group-hover:bg-[#FF5A4E]/20'
                    }`}
                  >
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold whitespace-nowrap">Courses</span>
                    <span
                      className={`block text-xs tabular-nums whitespace-nowrap ${
                        mode === 'course' ? 'text-[#5C6074]' : 'text-[#9DA4BE]'
                      }`}
                    >
                      {COURSES_CATALOGUE.length} curated
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Step 2: Search Box (Visible but inactive until Books or Courses is chosen) */}
            <div ref={searchWrapRef} className="relative max-w-2xl">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!mode) return;
                  setFocused(false);
                  onSubmitSearch(query);
                }}
                className={`relative flex items-center rounded-2xl p-1.5 transition-all duration-300 ${
                  mode
                    ? focused
                      ? 'bg-[#F4F1EA] shadow-[0_24px_56px_-18px_rgba(255,90,78,0.42),inset_0_1px_0_#fff] ring-2 ring-[#FF5A4E]'
                      : 'bg-[#F4F1EA] shadow-[0_20px_48px_-16px_rgba(6,8,18,0.65),inset_0_1px_0_#fff]'
                    : 'bg-[#1D223D]/70 border border-[#F4F1EA]/14 opacity-75 cursor-not-allowed'
                }`}
              >
                <div className="pl-3.5 pr-2 shrink-0 flex items-center">
                  {mode ? (
                    <Search className="w-5 h-5 text-[#14182D]/65" aria-hidden="true" />
                  ) : (
                    <Lock className="w-4 h-4 text-[#9DA4BE]" aria-hidden="true" />
                  )}
                </div>

                <input
                  ref={inputRef}
                  type="text"
                  disabled={!mode}
                  value={query}
                  onChange={(e) => {
                    onQueryChange(e.target.value);
                    setActiveSuggestion(-1);
                    setFocused(true);
                  }}
                  onFocus={() => setFocused(true)}
                  onKeyDown={handleKeyDown}
                  aria-label={
                    mode
                      ? `Search ${mode === 'book' ? 'books' : 'courses'}`
                      : 'Select Books or Courses to enable search'
                  }
                  placeholder={
                    !mode
                      ? 'Select Books or Courses above to unlock search…'
                      : mode === 'book'
                        ? 'Try “Design books under ₹500” or an author…'
                        : 'Try “Free Python courses under 5 hours”…'
                  }
                  className={`flex-1 min-w-0 bg-transparent py-3 pr-2 text-sm sm:text-[15px] focus:outline-none ${
                    mode
                      ? 'text-[#14182D] placeholder:text-[#74788C]'
                      : 'text-[#9DA4BE] placeholder:text-[#8E95B0] cursor-not-allowed'
                  }`}
                />

                {mode && query.length > 0 && (
                  <button
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => {
                      onQueryChange('');
                      inputRef.current?.focus();
                    }}
                    className="p-2 mr-1 rounded-full text-[#5C6074] hover:text-[#14182D] hover:bg-[#E2DDD2]/60 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <MagneticButton
                  type="submit"
                  disabled={!mode}
                  className={`px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 shrink-0 transition-all whitespace-nowrap ${
                    mode
                      ? 'glossy-coral-btn text-[#F4F1EA] cursor-pointer'
                      : 'bg-[#F4F1EA]/12 text-[#8E95B0] cursor-not-allowed'
                  }`}
                >
                  <span>Search</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </MagneticButton>
              </form>

              {showDropdown && (
                <SearchSuggestionsDropdown
                  suggestions={suggestions}
                  activeIndex={activeSuggestion}
                  query={query}
                  theme="dark"
                  onHoverIndex={setActiveSuggestion}
                  onSelect={(item) => {
                    setFocused(false);
                    onSelectSuggestion(item);
                  }}
                />
              )}
            </div>

            {/* Interactive natural language quick prompts */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <span className="text-[#8E95B0] shrink-0">
                {mode ? 'Try asking:' : 'Unlock smart queries like:'}
              </span>
              {(mode ? QUICK_PROMPTS[mode] : QUICK_PROMPTS.book.slice(0, 2).concat(QUICK_PROMPTS.course.slice(0, 1))).map(
                (promptText) => (
                  <button
                    key={promptText}
                    type="button"
                    onClick={() => {
                      const targetMode: ResourceType =
                        mode ?? (promptText.toLowerCase().includes('course') ? 'course' : 'book');
                      if (!mode) onSelectMode(targetMode, false);
                      onQueryChange(promptText);
                      onSubmitSearch(promptText);
                      setFocused(false);
                    }}
                    className="text-[#F4F1EA]/85 hover:text-[#FF5A4E] underline decoration-[#F4F1EA]/25 hover:decoration-[#FF5A4E] underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {promptText}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Right Column: Interactive 3D Multi-Genre Stage */}
          {!isLiveMode && (
            <Hero3DStage mode={mode} onOpenPreview={onOpenPreview} />
          )}
        </div>
      </div>
    </section>
  );
};
