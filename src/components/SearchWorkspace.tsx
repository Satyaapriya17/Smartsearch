import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  GraduationCap,
  HelpCircle,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X
} from 'lucide-react';
import {
  BOOK_CATEGORIES,
  BOOK_GENRES,
  COURSE_CATEGORIES,
  DIFFICULTIES
} from '../data/catalogue';
import {
  countActiveFilters,
  formatLength,
  formatPrice,
  getLiveSuggestions
} from '../utils/searchEngine';
import { ResourceArt } from './ResourceArt';
import { TiltCard } from './TiltCard';
import { SearchRescue } from './SearchRescue';
import { SearchSuggestionsDropdown } from './SearchSuggestionsDropdown';
import type {
  AnyResource,
  DurationFilter,
  PageCountFilter,
  ParsedIntent,
  PriceFilter,
  RescueAction,
  RescuePayload,
  ResourceType,
  ScoredResult,
  SearchFilters,
  SortOption
} from '../types';

interface SearchWorkspaceProps {
  mode: ResourceType;
  query: string;
  filters: SearchFilters;
  parsed: ParsedIntent;
  ignoreIntent: boolean;
  results: ScoredResult[];
  rescue: RescuePayload;
  isLiveMode: boolean;
  onQueryChange: (q: string) => void;
  onSubmitSearch: (q?: string) => void;
  onSelectSuggestion: (item: AnyResource) => void;
  onModeSwitch: (nextMode: ResourceType) => void;
  onFilterChange: <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => void;
  onClearIntent: () => void;
  onClearQuery: () => void;
  onResetAll: () => void;
  onBackHome: () => void;
  onExecuteRescue: (action: RescueAction) => void;
  onOpenResource: (item: AnyResource, reasons: string[]) => void;
}

const PRICE_LABELS: Record<PriceFilter, string> = {
  all: 'Any price',
  free: 'Free',
  under500: 'Under ₹500',
  under1000: 'Under ₹1,000',
  premium: 'Over ₹1,000'
};

const PAGE_LABELS: Record<PageCountFilter, string> = {
  all: 'Any length',
  short: 'Short (≤250 pp)',
  medium: 'Medium (251–400 pp)',
  long: 'Deep (>400 pp)'
};

const DURATION_LABELS: Record<DurationFilter, string> = {
  all: 'Any duration',
  quick: 'Quick (≤5 hrs)',
  medium: 'Balanced (5–20 hrs)',
  deep: 'Deep (>20 hrs)'
};

export const SearchWorkspace: React.FC<SearchWorkspaceProps> = ({
  mode,
  query,
  filters,
  parsed,
  ignoreIntent,
  results,
  rescue,
  isLiveMode,
  onQueryChange,
  onSubmitSearch,
  onSelectSuggestion,
  onModeSwitch,
  onFilterChange,
  onClearIntent,
  onClearQuery,
  onResetAll,
  onBackHome,
  onExecuteRescue,
  onOpenResource
}) => {
  const categories = mode === 'book' ? BOOK_CATEGORIES : COURSE_CATEGORIES;
  const activeCount = countActiveFilters(filters);
  const hasIntentChips = !ignoreIntent && parsed.chips.length > 0;
  const hasActiveState = activeCount > 0 || hasIntentChips || query.trim().length > 0;

  // Live sidebar Instant Search dropdown state
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);

  // Track hovered card so "03. Why This Result?" updates live in the left rail
  const [hoveredResult, setHoveredResult] = useState<ScoredResult | null>(null);
  const inspected = hoveredResult ?? results[0] ?? null;

  // Keep mobile sidebar compact and expandable
  const [mobileOpen, setMobileOpen] = useState(false);

  const suggestions = getLiveSuggestions(mode, query, 5);
  const showDropdown = focused && (query.trim().length > 0 || suggestions.length > 0);

  useEffect(() => {
    setHoveredResult(null);
  }, [mode, query, filters]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setFocused(false);
        setActiveSuggestion(-1);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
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

  return (
    <section
      id="search-workspace"
      aria-label="SmartSearch workspace with four core features and live results"
      className="bg-[#F4F1EA] text-[#14182D] min-h-[75vh] border-t border-[#E2DDD2]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
        {/* Main Two-Column Split: Left 4 Core Features Rail + Right Live Results */}
        <div className="flex flex-col lg:flex-row items-start gap-7 lg:gap-8">
          {/* Mobile toggle bar for 4 features sidebar */}
          <div className="w-full flex items-center justify-between gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#14182D] text-[#F4F1EA] text-xs font-semibold inline-flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#FF5A4E]" aria-hidden="true" />
                <span>{mobileOpen ? 'Hide 4 Features Panel' : 'Show 4 Features Panel'}</span>
              </span>
              {activeCount > 0 && (
                <span className="tabular-nums text-[#FF9B93]">{activeCount} active</span>
              )}
            </button>
            {isLiveMode && (
              <button
                type="button"
                onClick={onBackHome}
                className="px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD6C8] text-xs font-semibold text-[#14182D] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>3D Home</span>
              </button>
            )}
          </div>

          {/* ==========================================================
              LEFT SIDEBAR: THE 4 CORE FEATURES (Instant Search,
              Search DNA, Why This Result?, Search Rescue)
             ========================================================== */}
          <aside
            aria-label="Four core SmartSearch features"
            className={`${
              mobileOpen ? 'block' : 'hidden'
            } lg:block w-full lg:w-[320px] xl:w-[344px] shrink-0 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto editorial-scroll space-y-4 animate-fade-slide-up`}
          >
            <div className="glossy-navy-panel rounded-3xl border border-[#F4F1EA]/12 text-[#F4F1EA] p-5 space-y-5">
              {/* Sidebar top bar */}
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#F4F1EA]/10">
                <span className="font-display text-base font-medium text-[#F4F1EA]">
                  SmartSearch Features
                </span>
                {isLiveMode && (
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="hidden lg:inline-flex items-center gap-1 text-xs font-medium text-[#B6BBCF] hover:text-[#FF5A4E] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>3D Home</span>
                  </button>
                )}
              </div>

              {/* 01. INSTANT SEARCH */}
              <div className="space-y-2.5" ref={searchWrapRef}>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="sidebar-instant-search"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F1EA]"
                  >
                    <Search className="w-3.5 h-3.5 text-[#FF5A4E]" aria-hidden="true" />
                    <span>01. Instant Search</span>
                  </label>

                  {/* Compact Books / Courses switcher */}
                  <div
                    className="inline-flex items-center p-0.5 rounded-lg bg-[#0E1122] border border-[#F4F1EA]/12"
                    role="group"
                    aria-label="Switch between Books and Courses"
                  >
                    <button
                      type="button"
                      onClick={() => onModeSwitch('book')}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                        mode === 'book'
                          ? 'bg-[#FF5A4E] text-[#F4F1EA]'
                          : 'text-[#9DA4BE] hover:text-[#F4F1EA]'
                      }`}
                    >
                      <BookOpen className="w-3 h-3" aria-hidden="true" />
                      <span>Books</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onModeSwitch('course')}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                        mode === 'course'
                          ? 'bg-[#FF5A4E] text-[#F4F1EA]'
                          : 'text-[#9DA4BE] hover:text-[#F4F1EA]'
                      }`}
                    >
                      <GraduationCap className="w-3 h-3" aria-hidden="true" />
                      <span>Courses</span>
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFocused(false);
                      onSubmitSearch(query);
                    }}
                    className={`flex items-center rounded-xl bg-[#F4F1EA] px-3 py-1.5 transition-shadow ${
                      focused ? 'ring-2 ring-[#FF5A4E]' : ''
                    }`}
                  >
                    <input
                      id="sidebar-instant-search"
                      type="text"
                      value={query}
                      onChange={(e) => {
                        onQueryChange(e.target.value);
                        setActiveSuggestion(-1);
                        setFocused(true);
                      }}
                      onFocus={() => setFocused(true)}
                      onKeyDown={handleKeyDown}
                      placeholder={
                        mode === 'book'
                          ? 'Search books or “under ₹500”…'
                          : 'Search courses or “under 5 hrs”…'
                      }
                      className="flex-1 min-w-0 bg-transparent text-xs sm:text-[13px] py-1.5 text-[#14182D] placeholder:text-[#74788C] focus:outline-none"
                    />
                    {query.length > 0 && (
                      <button
                        type="button"
                        aria-label="Clear search query"
                        onClick={onClearQuery}
                        className="p-1 text-[#5C6074] hover:text-[#14182D] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="submit"
                      aria-label="Run search"
                      className="ml-1 w-7 h-7 rounded-lg bg-[#14182D] text-[#F4F1EA] flex items-center justify-center hover:bg-[#FF5A4E] transition-colors shrink-0 cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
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

                {hasIntentChips && (
                  <button
                    type="button"
                    onClick={onClearIntent}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#FF5A4E]/15 border border-[#FF5A4E]/35 text-[11px] font-medium text-[#FFB2AB] hover:bg-[#FF5A4E]/25 transition-colors cursor-pointer text-left"
                  >
                    <span className="truncate">
                      Detected: {parsed.chips.map((c) => c.label).join(' · ')}
                    </span>
                    <X className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="h-px bg-[#F4F1EA]/10" />

              {/* 02. SEARCH DNA */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F1EA]">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF5A4E]" aria-hidden="true" />
                    <span>02. Search DNA</span>
                  </span>
                  {hasActiveState && (
                    <button
                      type="button"
                      onClick={onResetAll}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FF9B93] hover:text-[#FF5A4E] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                <div className="space-y-2.5 text-xs">
                  {/* Subject */}
                  <label className="block space-y-1">
                    <span className="text-[11px] text-[#9DA4BE]">Subject / Category</span>
                    <select
                      value={filters.category}
                      onChange={(e) => onFilterChange('category', e.target.value)}
                      aria-label="Filter by subject category"
                      className="w-full rounded-xl bg-[#0E1122] border border-[#F4F1EA]/14 px-3 py-2 text-xs font-medium text-[#F4F1EA] focus:border-[#FF5A4E] focus:outline-none cursor-pointer"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat} className="bg-[#14182D] text-[#F4F1EA]">
                          {cat === 'All' ? 'All subjects' : cat}
                        </option>
                      ))}
                    </select>
                  </label>

                  {/* Genre (Books only) */}
                  {mode === 'book' && (
                    <label className="block space-y-1">
                      <span className="text-[11px] text-[#9DA4BE]">Genre</span>
                      <select
                        value={filters.genre}
                        onChange={(e) => onFilterChange('genre', e.target.value)}
                        aria-label="Filter by genre"
                        className="w-full rounded-xl bg-[#0E1122] border border-[#F4F1EA]/14 px-3 py-2 text-xs font-medium text-[#F4F1EA] focus:border-[#FF5A4E] focus:outline-none cursor-pointer"
                      >
                        {BOOK_GENRES.map((g) => (
                          <option key={g} value={g} className="bg-[#14182D] text-[#F4F1EA]">
                            {g === 'All' ? 'All genres' : g}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}

                  {/* Difficulty + Length/Duration in 2-col row */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="block space-y-1">
                      <span className="text-[11px] text-[#9DA4BE]">Difficulty</span>
                      <select
                        value={filters.difficulty}
                        onChange={(e) => onFilterChange('difficulty', e.target.value)}
                        aria-label="Filter by difficulty"
                        className="w-full rounded-xl bg-[#0E1122] border border-[#F4F1EA]/14 px-2.5 py-2 text-xs font-medium text-[#F4F1EA] focus:border-[#FF5A4E] focus:outline-none cursor-pointer"
                      >
                        {DIFFICULTIES.map((d) => (
                          <option key={d} value={d} className="bg-[#14182D] text-[#F4F1EA]">
                            {d === 'All' ? 'Any' : d}
                          </option>
                        ))}
                      </select>
                    </label>

                    {mode === 'book' ? (
                      <label className="block space-y-1">
                        <span className="text-[11px] text-[#9DA4BE]">Page Count</span>
                        <select
                          value={filters.pageCount}
                          onChange={(e) => onFilterChange('pageCount', e.target.value as PageCountFilter)}
                          aria-label="Filter by page count"
                          className="w-full rounded-xl bg-[#0E1122] border border-[#F4F1EA]/14 px-2.5 py-2 text-xs font-medium text-[#F4F1EA] focus:border-[#FF5A4E] focus:outline-none cursor-pointer"
                        >
                          {(Object.keys(PAGE_LABELS) as PageCountFilter[]).map((key) => (
                            <option key={key} value={key} className="bg-[#14182D] text-[#F4F1EA]">
                              {key === 'all' ? 'Any' : PAGE_LABELS[key].split(' ')[0]}
                            </option>
                          ))}
                        </select>
                      </label>
                    ) : (
                      <label className="block space-y-1">
                        <span className="text-[11px] text-[#9DA4BE]">Duration</span>
                        <select
                          value={filters.duration}
                          onChange={(e) => onFilterChange('duration', e.target.value as DurationFilter)}
                          aria-label="Filter by duration"
                          className="w-full rounded-xl bg-[#0E1122] border border-[#F4F1EA]/14 px-2.5 py-2 text-xs font-medium text-[#F4F1EA] focus:border-[#FF5A4E] focus:outline-none cursor-pointer"
                        >
                          {(Object.keys(DURATION_LABELS) as DurationFilter[]).map((key) => (
                            <option key={key} value={key} className="bg-[#14182D] text-[#F4F1EA]">
                              {key === 'all' ? 'Any' : DURATION_LABELS[key].split(' ')[0]}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                  </div>

                  {/* Price */}
                  <label className="block space-y-1">
                    <span className="text-[11px] text-[#9DA4BE]">Price</span>
                    <select
                      value={filters.price}
                      onChange={(e) => onFilterChange('price', e.target.value as PriceFilter)}
                      aria-label="Filter by price"
                      className="w-full rounded-xl bg-[#0E1122] border border-[#F4F1EA]/14 px-3 py-2 text-xs font-medium text-[#F4F1EA] focus:border-[#FF5A4E] focus:outline-none cursor-pointer"
                    >
                      {(Object.keys(PRICE_LABELS) as PriceFilter[]).map((key) => (
                        <option key={key} value={key} className="bg-[#14182D] text-[#F4F1EA]">
                          {PRICE_LABELS[key]}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <div className="h-px bg-[#F4F1EA]/10" />

              {/* 03. WHY THIS RESULT? */}
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F1EA]">
                  <HelpCircle className="w-3.5 h-3.5 text-[#FF5A4E]" aria-hidden="true" />
                  <span>03. Why This Result?</span>
                </div>

                {inspected ? (
                  <div className="rounded-2xl bg-[#0E1122]/85 border border-[#F4F1EA]/10 p-3.5 space-y-2">
                    <p className="text-xs font-semibold text-[#F4F1EA] leading-snug line-clamp-1">
                      {inspected.item.title}
                    </p>
                    <ul className="space-y-1.5">
                      {inspected.reasons.map((reason, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[11px] text-[#C5CAE0] leading-snug"
                        >
                          <Check className="w-3.5 h-3.5 text-[#FF5A4E] mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[10px] text-[#7E85A3] pt-0.5">
                      Hover any card on the right to inspect its match logic.
                    </p>
                  </div>
                ) : (
                  <p className="text-[11px] text-[#9DA4BE] leading-relaxed">
                    No exact match currently selected. Use Search Rescue below to recover results.
                  </p>
                )}
              </div>

              <div className="h-px bg-[#F4F1EA]/10" />

              {/* 04. SEARCH RESCUE */}
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F1EA]">
                  <Compass className="w-3.5 h-3.5 text-[#FF5A4E]" aria-hidden="true" />
                  <span>04. Search Rescue</span>
                </div>

                {results.length === 0 ? (
                  <div className="space-y-2">
                    <p className="text-[11px] text-[#FFB2AB] leading-snug">
                      0 matches found. Pick an action to recover results:
                    </p>
                    {rescue.actions.slice(0, 3).map((action) => (
                      <button
                        key={action.id}
                        type="button"
                        onClick={() => onExecuteRescue(action)}
                        className="w-full px-3 py-2 rounded-xl bg-[#FF5A4E]/15 hover:bg-[#FF5A4E]/28 border border-[#FF5A4E]/40 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span className="text-[11px] font-semibold text-[#F4F1EA] truncate">
                          {action.label}
                        </span>
                        <span className="text-[11px] font-semibold tabular-nums text-[#FFB2AB] shrink-0">
                          {action.additionalCount}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#0E1122]/85 border border-[#F4F1EA]/10 p-3.5 space-y-2.5">
                    <p className="text-[11px] text-[#B6BBCF] leading-snug">
                      Zero dead ends active. Switch formats anytime to explore matching{' '}
                      {rescue.otherMode === 'course' ? 'courses' : 'books'}.
                    </p>
                    {rescue.otherModeCount > 0 && (
                      <button
                        type="button"
                        onClick={() => onModeSwitch(rescue.otherMode)}
                        className="w-full px-3 py-2 rounded-xl bg-[#1F2545] hover:bg-[#FF5A4E] text-[11px] font-semibold text-[#F4F1EA] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span>
                          Switch to {rescue.otherMode === 'course' ? 'Courses' : 'Books'}
                        </span>
                        <span className="tabular-nums opacity-90">
                          {rescue.otherModeCount} {rescue.otherModeCount === 1 ? 'match' : 'matches'}
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* ==========================================================
              RIGHT SIDE: LIVE RESULTS HEADER, CATEGORY TABS & GRID
             ========================================================== */}
          <div className="flex-1 min-w-0 w-full space-y-6">
            {/* Compact Top Results Bar */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2DDD2]">
              <div>
                <p className="text-xs font-semibold text-[#FF5A4E] mb-1">
                  {mode === 'book' ? 'Books Catalogue' : 'Courses Catalogue'}
                  {query.trim() ? ` · “${query.trim()}”` : ''}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#14182D] tabular-nums">
                  {results.length} {results.length === 1 ? 'curated match' : 'curated matches'}
                </h2>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#5C6074] shrink-0">
                <span>Sort</span>
                <select
                  value={filters.sort}
                  onChange={(e) => onFilterChange('sort', e.target.value as SortOption)}
                  aria-label="Sort results"
                  className="bg-[#FAF8F3] border border-[#DCD6C8] rounded-xl px-3 py-2 text-xs font-semibold text-[#14182D] focus:border-[#FF5A4E] focus:outline-none cursor-pointer"
                >
                  <option value="relevance">Best Match</option>
                  <option value="priceAsc">Lowest Price</option>
                  <option value="lengthAsc">
                    {mode === 'book' ? 'Shortest Read' : 'Shortest Duration'}
                  </option>
                  <option value="newest">Newest Edition</option>
                </select>
              </label>
            </div>

            {/* Horizontal Category Quick Filter Strip */}
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1 editorial-scroll"
              role="tablist"
              aria-label="Quick category filter"
            >
              {categories.map((cat) => {
                const active = filters.category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onFilterChange('category', cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#14182D] text-[#F4F1EA] shadow-[0_8px_18px_-8px_rgba(20,24,45,0.45)]'
                        : 'bg-[#FAF8F3] text-[#4C5065] border border-[#E2DDD2] hover:border-[#14182D]/35 hover:text-[#14182D]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Active Removable Filter Tags */}
            {hasActiveState && (
              <div className="flex flex-wrap items-center gap-2 animate-fade-slide-up">
                {query.trim() && (
                  <button
                    type="button"
                    onClick={onClearQuery}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DCD6C8] text-xs font-medium text-[#14182D] hover:border-[#FF5A4E] transition-colors cursor-pointer"
                  >
                    <span>Query: “{query.trim()}”</span>
                    <X className="w-3 h-3 text-[#5C6074]" aria-hidden="true" />
                  </button>
                )}

                {hasIntentChips && (
                  <button
                    type="button"
                    onClick={onClearIntent}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5A4E]/10 border border-[#FF5A4E]/30 text-xs font-medium text-[#C5392E] hover:bg-[#FF5A4E]/18 transition-colors cursor-pointer"
                  >
                    <span>From query: {parsed.chips.map((c) => c.label).join(' · ')}</span>
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}

                {filters.category !== 'All' && (
                  <button
                    type="button"
                    onClick={() => onFilterChange('category', 'All')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14182D] text-[#F4F1EA] text-xs font-medium hover:bg-[#232948] transition-colors cursor-pointer"
                  >
                    <span>{filters.category}</span>
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}

                {mode === 'book' && filters.genre !== 'All' && (
                  <button
                    type="button"
                    onClick={() => onFilterChange('genre', 'All')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14182D] text-[#F4F1EA] text-xs font-medium hover:bg-[#232948] transition-colors cursor-pointer"
                  >
                    <span>{filters.genre}</span>
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}

                {filters.difficulty !== 'All' && (
                  <button
                    type="button"
                    onClick={() => onFilterChange('difficulty', 'All')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14182D] text-[#F4F1EA] text-xs font-medium hover:bg-[#232948] transition-colors cursor-pointer"
                  >
                    <span>{filters.difficulty}</span>
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}

                {mode === 'book' && filters.pageCount !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onFilterChange('pageCount', 'all')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14182D] text-[#F4F1EA] text-xs font-medium hover:bg-[#232948] transition-colors cursor-pointer"
                  >
                    <span>{PAGE_LABELS[filters.pageCount]}</span>
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}

                {mode === 'course' && filters.duration !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onFilterChange('duration', 'all')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14182D] text-[#F4F1EA] text-xs font-medium hover:bg-[#232948] transition-colors cursor-pointer"
                  >
                    <span>{DURATION_LABELS[filters.duration]}</span>
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}

                {filters.price !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onFilterChange('price', 'all')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14182D] text-[#F4F1EA] text-xs font-medium hover:bg-[#232948] transition-colors cursor-pointer"
                  >
                    <span>{PRICE_LABELS[filters.price]}</span>
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onResetAll}
                  className="ml-1 inline-flex items-center gap-1 text-xs font-semibold text-[#FF5A4E] hover:text-[#D94338] transition-colors cursor-pointer whitespace-nowrap px-1"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Reset all</span>
                </button>
              </div>
            )}

            {/* Results Grid OR Full Search Rescue State */}
            {results.length === 0 ? (
              <SearchRescue
                mode={mode}
                query={query}
                rescue={rescue}
                onExecuteAction={onExecuteRescue}
                onOpenResource={(item) =>
                  onOpenResource(item, [`Alternative ${item.category} recommendation`])
                }
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {results.map((scored, idx) => {
                  const { item, reasons } = scored;
                  return (
                    <div
                      key={item.id}
                      style={{ animationDelay: `${Math.min(idx * 32, 260)}ms` }}
                      className="animate-card-reveal h-full"
                    >
                      <TiltCard maxTilt={4} glareOpacity={0.14} className="rounded-3xl h-full">
                        <article
                          onClick={() => onOpenResource(item, reasons)}
                          onMouseEnter={() => setHoveredResult(scored)}
                          onFocus={() => setHoveredResult(scored)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onOpenResource(item, reasons);
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label={`Preview ${item.title} by ${item.creator}`}
                          className="group h-full flex flex-col glossy-pearl-card rounded-3xl border border-[#E2DDD2] overflow-hidden cursor-pointer transition-shadow duration-300"
                        >
                          <div className="p-3 pb-0">
                            <div
                              className={`w-full rounded-2xl overflow-hidden ${
                                item.type === 'book' ? 'aspect-[4/3]' : 'aspect-[16/10]'
                              }`}
                            >
                              <ResourceArt item={item} size="card" className="w-full h-full" />
                            </div>
                          </div>

                          <div className="flex-1 flex flex-col p-5 pt-4">
                            <p className="text-xs text-[#5C6074] truncate">
                              <span>{item.category}</span>
                              <span aria-hidden="true"> · </span>
                              <span>{item.difficulty}</span>
                              <span aria-hidden="true"> · </span>
                              <span className="tabular-nums">{formatLength(item)}</span>
                            </p>

                            <h3 className="font-display text-[19px] font-medium leading-snug text-[#14182D] mt-2 group-hover:text-[#FF5A4E] transition-colors line-clamp-2">
                              {item.title}
                            </h3>

                            <p className="text-xs font-medium text-[#5C6074] mt-1 truncate">
                              {item.creator}
                            </p>

                            <div className="mt-4 pt-3 border-t border-[#E6E1D6] flex-1">
                              <p className="text-[11px] font-semibold text-[#FF5A4E]">
                                Why this result?
                              </p>
                              <p className="text-xs text-[#2E334B] mt-1 leading-relaxed line-clamp-2">
                                {reasons.join(' · ')}
                              </p>
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-3">
                              <span
                                className={`text-base font-bold tabular-nums ${
                                  item.priceInr === 0 ? 'text-[#FF5A4E]' : 'text-[#14182D]'
                                }`}
                              >
                                {formatPrice(item.priceInr)}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14182D] group-hover:text-[#FF5A4E] transition-colors whitespace-nowrap">
                                <span>Preview</span>
                                <ArrowUpRight
                                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </span>
                            </div>
                          </div>
                        </article>
                      </TiltCard>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
