/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';
import { Header } from './components/Header';
import { HeroStage } from './components/HeroStage';
import { SearchWorkspace } from './components/SearchWorkspace';
import { ResourcePreviewModal } from './components/ResourcePreviewModal';
import { BOOK_CATEGORIES, COURSE_CATEGORIES } from './data/catalogue';
import {
  DEFAULT_FILTERS,
  buildSearchRescue,
  buildWhyThisResult,
  filterAndScoreResources,
  parseNaturalQuery
} from './utils/searchEngine';
import type { AnyResource, RescueAction, ResourceType, SearchFilters } from './types';

export default function App() {
  // User must choose Books or Courses before search unlocks
  const [selectedMode, setSelectedMode] = useState<ResourceType | null>(null);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [ignoreIntent, setIgnoreIntent] = useState(false);
  const [isLiveMode, setIsLiveMode] = useState(false);

  // Resource preview panel state
  const [previewItem, setPreviewItem] = useState<AnyResource | null>(null);
  const [previewReasons, setPreviewReasons] = useState<string[]>([]);

  const activeMode: ResourceType = selectedMode ?? 'book';

  const { results, parsed } = useMemo(
    () => filterAndScoreResources(activeMode, query, filters, ignoreIntent),
    [activeMode, query, filters, ignoreIntent]
  );

  const rescue = useMemo(
    () => buildSearchRescue(activeMode, query, filters, ignoreIntent),
    [activeMode, query, filters, ignoreIntent]
  );

  const scrollToWorkspace = () => {
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  // Switch between Books & Courses, cleanly resetting incompatible filters
  const handleSelectMode = (nextMode: ResourceType, focusSearch = false) => {
    setSelectedMode(nextMode);
    setIgnoreIntent(false);

    if (selectedMode && selectedMode !== nextMode) {
      const nextCategories = nextMode === 'book' ? BOOK_CATEGORIES : COURSE_CATEGORIES;
      setFilters((prev) => ({
        ...DEFAULT_FILTERS,
        category: nextCategories.includes(prev.category) ? prev.category : 'All',
        difficulty: prev.difficulty,
        price: prev.price,
        sort: prev.sort
      }));
    }

    if (!focusSearch) {
      setIsLiveMode(true);
      scrollToWorkspace();
    }
  };

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setIgnoreIntent(false);
  };

  const handleSubmitSearch = (submitted?: string) => {
    if (!selectedMode) return;
    if (typeof submitted === 'string') setQuery(submitted);
    setIsLiveMode(true);
    scrollToWorkspace();
  };

  const handleFilterChange = <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => {
    if (!selectedMode) setSelectedMode('book');
    setIsLiveMode(true);
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetAll = () => {
    setQuery('');
    setFilters(DEFAULT_FILTERS);
    setIgnoreIntent(false);
  };

  const handleResetHome = () => {
    setIsLiveMode(false);
    setQuery('');
    setFilters(DEFAULT_FILTERS);
    setIgnoreIntent(false);
    setSelectedMode(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToCatalogue = () => {
    if (!selectedMode) {
      setSelectedMode('book');
    }
    setIsLiveMode(true);
    scrollToWorkspace();
  };

  const handleExecuteRescue = (action: RescueAction) => {
    switch (action.actionType) {
      case 'clearFilter':
        if (action.filterKey && action.filterKey !== 'intent') {
          setFilters((prev) => ({
            ...prev,
            [action.filterKey as keyof SearchFilters]:
              DEFAULT_FILTERS[action.filterKey as keyof SearchFilters]
          }));
        }
        break;
      case 'clearIntent':
        setIgnoreIntent(true);
        break;
      case 'clearQuery':
        setQuery('');
        setIgnoreIntent(false);
        break;
      case 'switchMode':
        if (action.targetMode) {
          handleSelectMode(action.targetMode, false);
        }
        break;
      case 'resetAll':
      default:
        handleResetAll();
        break;
    }
  };

  const handleOpenPreview = (item: AnyResource, explicitReasons?: string[]) => {
    const computedReasons =
      explicitReasons && explicitReasons.length > 0
        ? explicitReasons
        : buildWhyThisResult(item, parseNaturalQuery(query, item.type), filters);
    setPreviewItem(item);
    setPreviewReasons(computedReasons);
  };

  const handleSelectSuggestion = (item: AnyResource) => {
    setSelectedMode(item.type);
    setIsLiveMode(true);
    handleOpenPreview(item);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#14182D] text-[#F4F1EA]">
      <Header
        onSelectMode={handleSelectMode}
        onResetHome={handleResetHome}
        onScrollToResults={handleScrollToCatalogue}
      />

      <main className="flex-1 flex flex-col">
        {!isLiveMode && (
          <HeroStage
            mode={selectedMode}
            query={query}
            isLiveMode={isLiveMode}
            onSelectMode={handleSelectMode}
            onQueryChange={handleQueryChange}
            onSubmitSearch={handleSubmitSearch}
            onSelectSuggestion={handleSelectSuggestion}
            onOpenPreview={(item) => handleOpenPreview(item)}
          />
        )}

        {isLiveMode || selectedMode ? (
          <SearchWorkspace
            mode={activeMode}
            query={query}
            filters={filters}
            parsed={parsed}
            ignoreIntent={ignoreIntent}
            results={results}
            rescue={rescue}
            isLiveMode={isLiveMode}
            onQueryChange={handleQueryChange}
            onSubmitSearch={handleSubmitSearch}
            onSelectSuggestion={handleSelectSuggestion}
            onModeSwitch={(next) => handleSelectMode(next, false)}
            onFilterChange={handleFilterChange}
            onClearIntent={() => setIgnoreIntent(true)}
            onClearQuery={() => {
              setQuery('');
              setIgnoreIntent(false);
            }}
            onResetAll={handleResetAll}
            onBackHome={handleResetHome}
            onExecuteRescue={handleExecuteRescue}
            onOpenResource={handleOpenPreview}
          />
        ) : (
          /* Quiet editorial welcome strip before mode is chosen */
          <section
            aria-label="How SmartSearch works"
            className="bg-[#F4F1EA] text-[#14182D] border-t border-[#E2DDD2]"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#FF5A4E]">01. Instant Search</p>
                  <h2 className="font-display text-xl font-medium text-[#14182D]">
                    Type like you think
                  </h2>
                  <p className="text-sm text-[#5C6074] leading-relaxed">
                    Combine topics, budgets, and time limits in plain language—live suggestions appear as you type.
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#FF5A4E]">02. Search DNA</p>
                  <h2 className="font-display text-xl font-medium text-[#14182D]">
                    Filters that adapt
                  </h2>
                  <p className="text-sm text-[#5C6074] leading-relaxed">
                    Switch between Books and Courses with tailored genre, page count, duration, and price controls.
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#FF5A4E]">03. Why This Result?</p>
                  <h2 className="font-display text-xl font-medium text-[#14182D]">
                    Transparent matching
                  </h2>
                  <p className="text-sm text-[#5C6074] leading-relaxed">
                    Every result explains why it fits your query using real catalogue attributes—no fake scores.
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#FF5A4E]">04. Search Rescue</p>
                  <h2 className="font-display text-xl font-medium text-[#14182D]">
                    Zero dead ends
                  </h2>
                  <p className="text-sm text-[#5C6074] leading-relaxed">
                    When nothing matches, get actionable filter relaxations, alternatives, and cross-mode counts.
                  </p>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-[#E2DDD2] flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleSelectMode('book', false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#14182D] text-[#F4F1EA] text-sm font-semibold hover:bg-[#232948] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Browse Books</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectMode('course', false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#14182D] border border-[#D7D1C3] text-sm font-semibold hover:border-[#14182D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>Browse Courses</span>
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Clean Editorial Footer */}
      <footer className="bg-[#14182D] border-t border-[#F4F1EA]/10 text-[#9DA4BE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-semibold text-[#F4F1EA]">SmartSearch</span>
            <span aria-hidden="true">·</span>
            <span>Curated Books &amp; Courses Discovery</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleSelectMode('book', false)}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer whitespace-nowrap"
            >
              Books
            </button>
            <button
              type="button"
              onClick={() => handleSelectMode('course', false)}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer whitespace-nowrap"
            >
              Courses
            </button>
            <button
              type="button"
              onClick={handleResetHome}
              className="hover:text-[#F4F1EA] transition-colors cursor-pointer whitespace-nowrap"
            >
              Back to top
            </button>
          </div>
        </div>
      </footer>

      <ResourcePreviewModal
        item={previewItem}
        reasons={previewReasons}
        onClose={() => setPreviewItem(null)}
      />
    </div>
  );
}
