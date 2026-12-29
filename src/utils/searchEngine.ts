import {
  BOOKS_CATALOGUE,
  COURSES_CATALOGUE,
  BOOK_CATEGORIES,
  COURSE_CATEGORIES
} from '../data/catalogue';
import type {
  AnyResource,
  BookResource,
  CourseResource,
  Difficulty,
  ParsedIntent,
  RescueAction,
  RescuePayload,
  ResourceType,
  ScoredResult,
  SearchFilters
} from '../types';

export const DEFAULT_FILTERS: SearchFilters = {
  category: 'All',
  genre: 'All',
  difficulty: 'All',
  price: 'all',
  pageCount: 'all',
  duration: 'all',
  sort: 'relevance'
};

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'for', 'of', 'in', 'to', 'on', 'with', 'and', 'or', 'me', 'find',
  'show', 'best', 'good', 'top', 'book', 'books', 'course', 'courses', 'learn', 'learning',
  'about', 'under', 'below', 'less', 'than', 'over', 'above', 'max', 'hour', 'hours',
  'hr', 'hrs', 'page', 'pages', 'rs', 'inr', 'rupees', 'rupee', '₹', 'cheap', 'affordable',
  'free', 'zero', 'cost', 'short', 'quick', 'beginner', 'beginners', 'intermediate',
  'advanced', 'starter', 'starters', 'intro', 'guide', 'guides', 'that', 'are', 'is', 'my',
  'some', 'any', 'want', 'need'
]);

const CATEGORY_ALIASES: Array<{ terms: string[]; category: string; modes: ResourceType[] }> = [
  { terms: ['ux', 'ui', 'design', 'typography', 'figma', 'css', 'layout', 'designing', 'visual'], category: 'Design', modes: ['book', 'course'] },
  { terms: ['python', 'javascript', 'react', 'typescript', 'coding', 'code', 'programming', 'fullstack', 'algorithm', 'algorithms', 'node', 'software', 'cs50'], category: 'Programming', modes: ['course'] },
  { terms: ['python', 'javascript', 'coding', 'code', 'programming', 'database', 'databases', 'systems', 'tech', 'technology', 'backend'], category: 'Technology', modes: ['book'] },
  { terms: ['data', 'sql', 'analytics', 'seaborn', 'plotly', 'kaggle', 'visualization'], category: 'Data Science', modes: ['course'] },
  { terms: ['ai', 'ml', 'machine', 'deep', 'llm', 'generative', 'neural'], category: 'AI & ML', modes: ['course'] },
  { terms: ['psychology', 'habit', 'habits', 'bias', 'mindset', 'behavioral', 'ikigai'], category: 'Psychology', modes: ['book'] },
  { terms: ['business', 'startup', 'marketing', 'strategy', 'entrepreneurship', 'excel', 'spreadsheet', 'spreadsheets', 'economics'], category: 'Business', modes: ['book', 'course'] },
  { terms: ['finance', 'investing', 'money', 'budgeting', 'saving', 'markets', 'wealth'], category: 'Finance', modes: ['course'] },
  { terms: ['finance', 'money', 'investing', 'wealth'], category: 'Business', modes: ['book'] },
  { terms: ['writing', 'rhetoric', 'copywriting', 'prose', 'essays', 'communication', 'speaking', 'presentation'], category: 'Writing', modes: ['book', 'course'] },
  { terms: ['science', 'physics', 'space', 'cosmology', 'astronomy', 'biology', 'dna', 'nature', 'ecology', 'electronics', 'circuits', 'engineering'], category: 'Science', modes: ['book', 'course'] },
  { terms: ['philosophy', 'stoic', 'stoicism', 'meditations', 'ethics'], category: 'Philosophy', modes: ['book'] },
  { terms: ['philosophy', 'humanities', 'ethics', 'history', 'civilization', 'world'], category: 'Humanities', modes: ['course'] },
  { terms: ['history', 'sapiens', 'anthropology', 'india', 'heritage'], category: 'History', modes: ['book'] },
  { terms: ['fiction', 'novel', 'dune', 'scifi', 'sci-fi', 'classic', 'classics', 'literature', 'story', 'romance', 'orwell', 'austen'], category: 'Fiction', modes: ['book'] },
  { terms: ['biography', 'memoir', 'autobiography', 'kalam', 'jobs', 'westover', 'life'], category: 'Biography', modes: ['book'] },
  { terms: ['health', 'wellness', 'sleep', 'breath', 'breathing', 'fitness', 'well-being', 'wellbeing', 'happiness', 'nutrition'], category: 'Health & Wellness', modes: ['book', 'course'] },
  { terms: ['cooking', 'cook', 'food', 'recipes', 'culinary', 'kitchen', 'baking', 'chef'], category: 'Cooking', modes: ['book'] },
  { terms: ['language', 'languages', 'spanish', 'japanese', 'hiragana', 'french', 'korean'], category: 'Languages', modes: ['course'] },
  { terms: ['music', 'guitar', 'piano', 'chords', 'drawing', 'sketching', 'art', 'arts', 'illustration'], category: 'Music & Arts', modes: ['course'] },
  { terms: ['photo', 'photography', 'camera', 'lighting'], category: 'Photography', modes: ['course'] }
];

export function formatPrice(priceInr: number): string {
  if (priceInr === 0) return 'Free';
  return `₹${priceInr.toLocaleString('en-IN')}`;
}

export function formatLength(item: AnyResource): string {
  if (item.type === 'book') {
    return `${item.pages} pages`;
  }
  return item.durationHours === 1 ? '1 hour' : `${item.durationHours} hours`;
}

export function parseNaturalQuery(rawQuery: string, mode: ResourceType): ParsedIntent {
  const q = rawQuery.trim().toLowerCase();
  const chips: ParsedIntent['chips'] = [];
  if (!q) {
    return { rawQuery, cleanTerms: [], chips };
  }

  let detectedFreeOnly = false;
  let detectedMaxPrice: number | undefined;
  let detectedMaxHours: number | undefined;
  let detectedMaxPages: number | undefined;
  let detectedDifficulty: Difficulty | undefined;
  let detectedCategory: string | undefined;
  let detectedModeHint: ResourceType | undefined;

  if (/\bbooks?\b/.test(q)) detectedModeHint = 'book';
  if (/\bcourses?\b/.test(q)) detectedModeHint = 'course';

  // Free detection
  if (/\b(free|open access|no cost|₹\s*0)\b/.test(q)) {
    detectedFreeOnly = true;
    chips.push({ id: 'intent-free', label: 'Free only', kind: 'price' });
  }

  // Price cap detection: "under ₹500", "below 400", "under rs 1000", "less than ₹600"
  const priceMatch = q.match(/(?:under|below|less\s+than|max|<=?)\s*(?:₹|rs\.?|inr)?\s*(\d{2,5})(?!\s*(?:h|hr|hrs|hour|hours|p|pg|page|pages)\b)/i);
  if (priceMatch && !detectedFreeOnly) {
    const val = parseInt(priceMatch[1], 10);
    if (!Number.isNaN(val) && val > 0) {
      detectedMaxPrice = val;
      chips.push({ id: 'intent-price', label: `Under ₹${val}`, kind: 'price' });
    }
  } else if (!detectedFreeOnly && /\b(cheap|affordable|budget)\b/.test(q)) {
    detectedMaxPrice = 500;
    chips.push({ id: 'intent-price', label: 'Under ₹500', kind: 'price' });
  }

  // Duration cap detection: "under 5 hours", "< 4 hrs", "short", "quick"
  const hourMatch = q.match(/(?:under|below|less\s+than|max|<=?)\s*(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hour|hours)\b/i);
  if (hourMatch && mode === 'course') {
    const hrs = parseFloat(hourMatch[1]);
    if (!Number.isNaN(hrs) && hrs > 0) {
      detectedMaxHours = hrs;
      chips.push({ id: 'intent-hours', label: `Under ${hrs}h`, kind: 'duration' });
    }
  } else if (mode === 'course' && /\b(short|quick|bite-?sized|micro)\b/.test(q)) {
    detectedMaxHours = 5;
    chips.push({ id: 'intent-hours', label: 'Under 5h', kind: 'duration' });
  }

  // Page count cap detection for books: "under 300 pages", "short books"
  const pageMatch = q.match(/(?:under|below|less\s+than|max|<=?)\s*(\d{2,4})\s*(?:p|pg|page|pages)\b/i);
  if (pageMatch && mode === 'book') {
    const pages = parseInt(pageMatch[1], 10);
    if (!Number.isNaN(pages) && pages > 0) {
      detectedMaxPages = pages;
      chips.push({ id: 'intent-pages', label: `Under ${pages} pp`, kind: 'pages' });
    }
  } else if (mode === 'book' && /\b(short|quick|concise)\b/.test(q)) {
    detectedMaxPages = 260;
    chips.push({ id: 'intent-pages', label: 'Under 260 pp', kind: 'pages' });
  }

  // Difficulty detection
  if (/\b(beginner|beginners|starter|starters|intro|basics|basic|fundamentals|newbie|easy)\b/.test(q)) {
    detectedDifficulty = 'Beginner';
    chips.push({ id: 'intent-diff', label: 'Beginner', kind: 'difficulty' });
  } else if (/\b(intermediate)\b/.test(q)) {
    detectedDifficulty = 'Intermediate';
    chips.push({ id: 'intent-diff', label: 'Intermediate', kind: 'difficulty' });
  } else if (/\b(advanced|expert|deep dive|senior)\b/.test(q)) {
    detectedDifficulty = 'Advanced';
    chips.push({ id: 'intent-diff', label: 'Advanced', kind: 'difficulty' });
  }

  // Category detection
  const validCategories = mode === 'book' ? BOOK_CATEGORIES : COURSE_CATEGORIES;
  for (const alias of CATEGORY_ALIASES) {
    if (!alias.modes.includes(mode)) continue;
    if (!validCategories.includes(alias.category)) continue;
    const hit = alias.terms.some((term) => new RegExp(`\\b${term}\\b`, 'i').test(q));
    if (hit) {
      detectedCategory = alias.category;
      chips.push({ id: 'intent-cat', label: alias.category, kind: 'category' });
      break;
    }
  }

  // Extract clean residual keyword terms (keep meaningful domain words!)
  const stripped = q
    .replace(
      /(?:under|below|less\s+than|max|<=?)\s*(?:₹|rs\.?|inr)?\s*\d+(?:\.\d+)?\s*(?:hours|hour|hrs|hr|h|pages|page|pg|p)?\b/gi,
      ' '
    )
    .replace(/[^a-z0-9+#\s-]/g, ' ');

  const cleanTerms = Array.from(
    new Set(
      stripped
        .split(/\s+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 2 && !STOP_WORDS.has(t))
    )
  );

  return {
    rawQuery,
    cleanTerms,
    detectedCategory,
    detectedDifficulty,
    detectedMaxPrice,
    detectedFreeOnly,
    detectedMaxHours,
    detectedMaxPages,
    detectedModeHint,
    chips
  };
}

function matchesPriceFilter(item: AnyResource, price: SearchFilters['price']): boolean {
  if (price === 'all') return true;
  if (price === 'free') return item.priceInr === 0;
  if (price === 'under500') return item.priceInr <= 500;
  if (price === 'under1000') return item.priceInr <= 1000;
  if (price === 'premium') return item.priceInr > 1000;
  return true;
}

function matchesPageCount(item: BookResource, filter: SearchFilters['pageCount']): boolean {
  if (filter === 'all') return true;
  if (filter === 'short') return item.pages <= 250;
  if (filter === 'medium') return item.pages > 250 && item.pages <= 400;
  if (filter === 'long') return item.pages > 400;
  return true;
}

function matchesDuration(item: CourseResource, filter: SearchFilters['duration']): boolean {
  if (filter === 'all') return true;
  if (filter === 'quick') return item.durationHours <= 5;
  if (filter === 'medium') return item.durationHours > 5 && item.durationHours <= 20;
  if (filter === 'deep') return item.durationHours > 20;
  return true;
}

function buildSearchableText(item: AnyResource): string {
  const extra =
    item.type === 'book'
      ? `${item.genre} ${item.publisher}`
      : `${item.platform} ${item.format}`;
  return `${item.title} ${item.creator} ${item.category} ${item.difficulty} ${item.description} ${item.keywords.join(' ')} ${extra}`.toLowerCase();
}

export function buildWhyThisResult(
  item: AnyResource,
  parsed: ParsedIntent,
  filters: SearchFilters
): string[] {
  const reasons: string[] = [];
  const haystack = buildSearchableText(item);

  // Subject/Category match
  if (filters.category !== 'All' && item.category === filters.category) {
    reasons.push(`In your selected ${item.category} category`);
  } else if (parsed.detectedCategory && item.category === parsed.detectedCategory) {
    reasons.push(`Matches ${item.category} subject`);
  }

  // Genre match (books)
  if (item.type === 'book' && filters.genre !== 'All' && item.genre === filters.genre) {
    reasons.push(`${item.genre} genre`);
  }

  // Keyword match
  const matchedTerm = parsed.cleanTerms.find((term) => haystack.includes(term));
  if (matchedTerm && !reasons.some((r) => r.toLowerCase().includes(matchedTerm))) {
    const label = matchedTerm.charAt(0).toUpperCase() + matchedTerm.slice(1);
    if (item.title.toLowerCase().includes(matchedTerm)) {
      reasons.push(`Title features "${label}"`);
    } else if (item.creator.toLowerCase().includes(matchedTerm)) {
      reasons.push(`By ${item.creator}`);
    } else {
      reasons.push(`Covers ${label}`);
    }
  }

  // Price match
  if (parsed.detectedFreeOnly || filters.price === 'free') {
    reasons.push('Free to access');
  } else if (parsed.detectedMaxPrice !== undefined && item.priceInr <= parsed.detectedMaxPrice) {
    reasons.push(
      item.priceInr === 0
        ? `Free (within your ₹${parsed.detectedMaxPrice} limit)`
        : `${formatPrice(item.priceInr)} (under ₹${parsed.detectedMaxPrice})`
    );
  } else if (filters.price === 'under500' && item.priceInr <= 500) {
    reasons.push(item.priceInr === 0 ? 'Free (under ₹500)' : `Priced at ${formatPrice(item.priceInr)}`);
  } else if (filters.price === 'under1000' && item.priceInr <= 1000) {
    reasons.push(item.priceInr === 0 ? 'Free (under ₹1,000)' : `Priced at ${formatPrice(item.priceInr)}`);
  } else if (item.priceInr === 0 && reasons.length < 3) {
    reasons.push('Free open-access resource');
  }

  // Duration / Page length match
  if (item.type === 'course') {
    if (parsed.detectedMaxHours !== undefined && item.durationHours <= parsed.detectedMaxHours) {
      reasons.push(`${item.durationHours}h duration (under ${parsed.detectedMaxHours}h)`);
    } else if (filters.duration === 'quick' && item.durationHours <= 5) {
      reasons.push(`Focused ${item.durationHours}-hour pace`);
    } else if (filters.duration === 'medium' && item.durationHours > 5 && item.durationHours <= 20) {
      reasons.push(`Balanced ${item.durationHours}-hour track`);
    }
  } else {
    if (parsed.detectedMaxPages !== undefined && item.pages <= parsed.detectedMaxPages) {
      reasons.push(`${item.pages} pages (under ${parsed.detectedMaxPages})`);
    } else if (filters.pageCount === 'short' && item.pages <= 250) {
      reasons.push(`Concise ${item.pages}-page read`);
    }
  }

  // Difficulty match
  if (filters.difficulty !== 'All' && item.difficulty === filters.difficulty) {
    reasons.push(`${item.difficulty}-friendly level`);
  } else if (parsed.detectedDifficulty && item.difficulty === parsed.detectedDifficulty) {
    reasons.push(`${item.difficulty}-friendly level`);
  }

  // Fallback grounded facts when browsing without active query/filters
  if (reasons.length === 0) {
    reasons.push(`${item.category} · ${item.difficulty} level`);
    if (item.type === 'book') {
      reasons.push(`${item.pages} pages · ${formatPrice(item.priceInr)}`);
    } else {
      reasons.push(`${item.durationHours}h · ${formatPrice(item.priceInr)}`);
    }
  }

  return reasons.slice(0, 3);
}

export function getCatalogueForMode(mode: ResourceType): AnyResource[] {
  return mode === 'book' ? BOOKS_CATALOGUE : COURSES_CATALOGUE;
}

export function filterAndScoreResources(
  mode: ResourceType,
  query: string,
  filters: SearchFilters,
  ignoreIntent = false
): { results: ScoredResult[]; parsed: ParsedIntent } {
  const pool = getCatalogueForMode(mode);
  const parsed = ignoreIntent
    ? { rawQuery: query, cleanTerms: parseNaturalQuery(query, mode).cleanTerms, chips: [] }
    : parseNaturalQuery(query, mode);

  const scored: ScoredResult[] = [];

  for (const item of pool) {
    // 1. Explicit Search DNA Filters
    if (filters.category !== 'All' && item.category !== filters.category) continue;
    if (filters.difficulty !== 'All' && item.difficulty !== filters.difficulty) continue;
    if (!matchesPriceFilter(item, filters.price)) continue;

    if (item.type === 'book') {
      if (filters.genre !== 'All' && item.genre !== filters.genre) continue;
      if (!matchesPageCount(item, filters.pageCount)) continue;
    } else {
      if (!matchesDuration(item, filters.duration)) continue;
    }

    // 2. Natural-language parsed constraints (if active and not dismissed)
    if (!ignoreIntent) {
      if (parsed.detectedFreeOnly && item.priceInr > 0) continue;
      if (parsed.detectedMaxPrice !== undefined && item.priceInr > parsed.detectedMaxPrice) continue;
      if (parsed.detectedDifficulty && filters.difficulty === 'All' && item.difficulty !== parsed.detectedDifficulty) continue;
      if (item.type === 'course' && parsed.detectedMaxHours !== undefined && item.durationHours > parsed.detectedMaxHours) continue;
      if (item.type === 'book' && parsed.detectedMaxPages !== undefined && item.pages > parsed.detectedMaxPages) continue;
    }

    // 3. Text relevance scoring
    let score = 10;
    const titleLower = item.title.toLowerCase();
    const creatorLower = item.creator.toLowerCase();
    const categoryLower = item.category.toLowerCase();
    const haystack = buildSearchableText(item);

    if (parsed.cleanTerms.length > 0) {
      let termHits = 0;
      for (const term of parsed.cleanTerms) {
        if (titleLower.includes(term)) {
          score += 35;
          termHits++;
        } else if (categoryLower.includes(term)) {
          score += 22;
          termHits++;
        } else if (item.keywords.some((kw) => kw.toLowerCase().includes(term))) {
          score += 18;
          termHits++;
        } else if (creatorLower.includes(term)) {
          score += 16;
          termHits++;
        } else if (haystack.includes(term)) {
          score += 8;
          termHits++;
        }
      }

      // Require at least one keyword hit when user typed specific search terms
      const allTermsAreCategory = parsed.cleanTerms.every((t) =>
        categoryLower.includes(t)
      );
      if (termHits === 0 && !allTermsAreCategory) continue;
    }

    if (parsed.detectedCategory && item.category === parsed.detectedCategory) {
      score += 25;
    }

    // Gentle preference bonus for featured photographed items & open access
    if (item.imageUrl) score += 3;
    if (item.priceInr === 0) score += 1;

    scored.push({
      item,
      score,
      reasons: buildWhyThisResult(item, parsed, filters)
    });
  }

  // Sort results
  scored.sort((a, b) => {
    if (filters.sort === 'priceAsc') return a.item.priceInr - b.item.priceInr || b.score - a.score;
    if (filters.sort === 'newest') return b.item.year - a.item.year || b.score - a.score;
    if (filters.sort === 'lengthAsc') {
      const lenA = a.item.type === 'book' ? a.item.pages : a.item.durationHours;
      const lenB = b.item.type === 'book' ? b.item.pages : b.item.durationHours;
      return lenA - lenB || b.score - a.score;
    }
    return b.score - a.score;
  });

  return { results: scored, parsed };
}

export function getLiveSuggestions(
  mode: ResourceType,
  query: string,
  limit = 6
): AnyResource[] {
  const pool = getCatalogueForMode(mode);
  const trimmed = query.trim();
  if (!trimmed) {
    return pool.slice(0, 4);
  }

  const { results } = filterAndScoreResources(mode, trimmed, DEFAULT_FILTERS, false);
  if (results.length > 0) {
    return results.slice(0, limit).map((r) => r.item);
  }

  // Fallback loose substring match without numeric intent constraints
  const terms = parseNaturalQuery(trimmed, mode).cleanTerms;
  if (terms.length === 0) return [];
  return pool
    .filter((item) => {
      const text = buildSearchableText(item);
      return terms.some((t) => text.includes(t));
    })
    .slice(0, limit);
}

export function countActiveFilters(filters: SearchFilters): number {
  let count = 0;
  if (filters.category !== 'All') count++;
  if (filters.genre !== 'All') count++;
  if (filters.difficulty !== 'All') count++;
  if (filters.price !== 'all') count++;
  if (filters.pageCount !== 'all') count++;
  if (filters.duration !== 'all') count++;
  return count;
}

export function buildSearchRescue(
  mode: ResourceType,
  query: string,
  filters: SearchFilters,
  ignoreIntent: boolean
): RescuePayload {
  const actions: RescueAction[] = [];

  // 1. Check relaxing each active explicit filter
  const relaxCandidates: Array<{ key: keyof SearchFilters; label: string; detail: string }> = [
    { key: 'price', label: 'Remove price filter', detail: 'Include all price tiers' },
    { key: 'duration', label: 'Remove duration limit', detail: 'Show longer and deeper courses' },
    { key: 'pageCount', label: 'Remove page count filter', detail: 'Include books of any length' },
    { key: 'difficulty', label: 'Allow any difficulty', detail: 'Beginner through Advanced' },
    { key: 'genre', label: 'Remove genre filter', detail: 'Browse all book genres' },
    { key: 'category', label: 'Show all subjects', detail: 'Search across the full catalogue' }
  ];

  for (const cand of relaxCandidates) {
    if (filters[cand.key] === DEFAULT_FILTERS[cand.key]) continue;
    const relaxed: SearchFilters = { ...filters, [cand.key]: DEFAULT_FILTERS[cand.key] };
    const { results } = filterAndScoreResources(mode, query, relaxed, ignoreIntent);
    if (results.length > 0) {
      actions.push({
        id: `relax-${cand.key}`,
        label: cand.label,
        detail: cand.detail,
        additionalCount: results.length,
        actionType: 'clearFilter',
        filterKey: cand.key
      });
    }
  }

  // 2. Check relaxing parsed natural-language limits (e.g. "under ₹50" or "under 1 hour")
  const parsed = parseNaturalQuery(query, mode);
  if (!ignoreIntent && parsed.chips.length > 0) {
    const loose = filterAndScoreResources(mode, query, filters, true);
    if (loose.results.length > 0) {
      actions.push({
        id: 'relax-intent',
        label: 'Relax query price & length limits',
        detail: 'Keep your keywords while widening detected constraints',
        additionalCount: loose.results.length,
        actionType: 'clearIntent'
      });
    }
  }

  // 3. Check clearing the search query while keeping filters
  if (query.trim().length > 0 && countActiveFilters(filters) > 0) {
    const noQuery = filterAndScoreResources(mode, '', filters, true);
    if (noQuery.results.length > 0) {
      actions.push({
        id: 'clear-query',
        label: 'Clear search text',
        detail: 'Keep your selected filters and browse matches',
        additionalCount: noQuery.results.length,
        actionType: 'clearQuery'
      });
    }
  }

  // 4. Check switching to the opposite mode (Books <-> Courses)
  const otherMode: ResourceType = mode === 'book' ? 'course' : 'book';
  const compatibleFilters: SearchFilters = {
    ...DEFAULT_FILTERS,
    difficulty: filters.difficulty,
    price: filters.price
  };
  // Try matching query & compatible category in the other mode
  const otherCats = otherMode === 'book' ? BOOK_CATEGORIES : COURSE_CATEGORIES;
  if (filters.category !== 'All' && otherCats.includes(filters.category)) {
    compatibleFilters.category = filters.category;
  }

  let otherModeResults = filterAndScoreResources(otherMode, query, compatibleFilters, false).results;
  if (otherModeResults.length === 0 && query.trim().length > 0) {
    otherModeResults = filterAndScoreResources(otherMode, query, DEFAULT_FILTERS, true).results;
  }

  if (otherModeResults.length > 0) {
    actions.push({
      id: `switch-${otherMode}`,
      label: otherMode === 'course' ? 'Switch to Courses' : 'Switch to Books',
      detail:
        otherMode === 'course'
          ? 'Explore matching courses with guided practice'
          : 'Explore matching books for deeper reading',
      additionalCount: otherModeResults.length,
      actionType: 'switchMode',
      targetMode: otherMode
    });
  }

  // 5. Fallback reset all
  if (actions.length === 0 || (countActiveFilters(filters) > 1 && query.trim().length > 0)) {
    const allCount = getCatalogueForMode(mode).length;
    actions.push({
      id: 'reset-all',
      label: `Browse all ${mode === 'book' ? 'Books' : 'Courses'}`,
      detail: 'Reset search and every active filter',
      additionalCount: allCount,
      actionType: 'resetAll'
    });
  }

  // Gather smart alternative recommendations from current mode
  const pool = getCatalogueForMode(mode);
  const terms = parsed.cleanTerms;
  let alternatives: AnyResource[] = [];

  if (terms.length > 0 || parsed.detectedCategory || filters.category !== 'All') {
    alternatives = pool
      .map((item) => {
        const hay = buildSearchableText(item);
        let relevance = 0;
        if (filters.category !== 'All' && item.category === filters.category) relevance += 5;
        if (parsed.detectedCategory && item.category === parsed.detectedCategory) relevance += 5;
        for (const t of terms) {
          if (hay.includes(t)) relevance += 3;
        }
        if (filters.difficulty !== 'All' && item.difficulty === filters.difficulty) relevance += 2;
        if (item.priceInr === 0) relevance += 1;
        return { item, relevance };
      })
      .filter((x) => x.relevance > 0)
      .sort((a, b) => b.relevance - a.relevance)
      .slice(0, 3)
      .map((x) => x.item);
  }

  if (alternatives.length < 3) {
    const existingIds = new Set(alternatives.map((a) => a.id));
    for (const item of pool) {
      if (alternatives.length >= 3) break;
      if (!existingIds.has(item.id)) {
        alternatives.push(item);
        existingIds.add(item.id);
      }
    }
  }

  return {
    actions: actions.slice(0, 4),
    alternativeItems: alternatives,
    otherModeCount: otherModeResults.length,
    otherMode
  };
}
