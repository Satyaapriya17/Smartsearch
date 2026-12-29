export type ResourceType = 'book' | 'course';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type CoverMotif = 'arch' | 'grid' | 'circle' | 'lines' | 'prism' | 'wave' | 'frame' | 'stack';

export type CoverTone = 'navy' | 'pearl' | 'coral' | 'slate' | 'terracotta' | 'linen' | 'indigo' | 'sand';

export interface BaseResource {
  id: string;
  type: ResourceType;
  title: string;
  creator: string; // Author (books) or Instructor / Institution (courses)
  category: string; // Primary subject/category
  difficulty: Difficulty;
  priceInr: number; // 0 means Free
  year: number;
  description: string;
  highlights: string[];
  url: string;
  urlLabel: string;
  keywords: string[];
  imageUrl?: string; // Generated studio photography path if assigned
  coverTone: CoverTone;
  coverMotif: CoverMotif;
  editionNote?: string;
}

export interface BookResource extends BaseResource {
  type: 'book';
  genre: string;
  pages: number;
  publisher: string;
  isbn?: string;
}

export interface CourseResource extends BaseResource {
  type: 'course';
  durationHours: number;
  platform: string;
  format: string;
  certificateAvailable: boolean;
}

export type AnyResource = BookResource | CourseResource;

export type PriceFilter = 'all' | 'free' | 'under500' | 'under1000' | 'premium';
export type PageCountFilter = 'all' | 'short' | 'medium' | 'long'; // <=250, 251-400, >400
export type DurationFilter = 'all' | 'quick' | 'medium' | 'deep'; // <=5h, 5-20h, >20h
export type SortOption = 'relevance' | 'priceAsc' | 'lengthAsc' | 'newest';

export interface SearchFilters {
  category: string; // 'All' or exact category name
  genre: string; // Books only: 'All' or exact genre
  difficulty: string; // 'All' or Difficulty
  price: PriceFilter;
  pageCount: PageCountFilter; // Books only
  duration: DurationFilter; // Courses only
  sort: SortOption;
}

export interface ParsedIntent {
  rawQuery: string;
  cleanTerms: string[];
  detectedCategory?: string;
  detectedDifficulty?: Difficulty;
  detectedMaxPrice?: number;
  detectedFreeOnly?: boolean;
  detectedMaxHours?: number;
  detectedMaxPages?: number;
  detectedModeHint?: ResourceType;
  chips: Array<{ id: string; label: string; kind: 'price' | 'duration' | 'pages' | 'difficulty' | 'category' }>;
}

export interface ScoredResult<T extends AnyResource = AnyResource> {
  item: T;
  score: number;
  reasons: string[];
}

export interface RescueAction {
  id: string;
  label: string;
  detail: string;
  additionalCount: number;
  actionType: 'clearFilter' | 'clearQuery' | 'clearIntent' | 'switchMode' | 'resetAll';
  filterKey?: keyof SearchFilters | 'intent';
  targetMode?: ResourceType;
}

export interface RescuePayload {
  actions: RescueAction[];
  alternativeItems: AnyResource[];
  otherModeCount: number;
  otherMode: ResourceType;
}
