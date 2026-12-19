export type SourceCategory =
  | 'Biography'
  | 'Timeline'
  | 'Speeches'
  | 'Quotes'
  | 'Vision'
  | 'Gallery'
  | 'Documents';

export interface SourceReference {
  id: string;
  category: SourceCategory;
  title: string;
  institution: string;
  url: string;
  publication?: string;
  supports: string;
  type: 'Primary Government' | 'Primary Archival' | 'Academic' | 'Public Domain Media';
}

export interface BioChapter {
  id: string;
  number: string;
  title: string;
  period: string;
  readingTime: string;
  image: string;
  imageCaption: string;
  imageAttribution: string;
  summary: string;
  paragraphs: string[];
  keyFact: {
    label: string;
    value: string;
  };
  sourceIds: string[];
}

export type TimelineCategory =
  | 'Early Life'
  | 'Education'
  | 'Legal & Politics'
  | 'Pakistan Movement'
  | 'Independence'
  | 'Nation-Building';

export interface TimelineEvent {
  id: string;
  year: number;
  dateLabel: string;
  title: string;
  location: string;
  category: TimelineCategory;
  era: '1876–1905' | '1906–1928' | '1929–1939' | '1940–1946' | '1947–1948';
  summary: string;
  details: string;
  image?: string;
  imageCaption?: string;
  sourceIds: string[];
}

export type SpeechCategory =
  | 'Constituent Assembly'
  | 'Muslim League'
  | 'Pakistan Movement'
  | 'Education'
  | 'Nation-Building'
  | 'Constitutionalism';

export interface SpeechEntry {
  id: string;
  title: string;
  date: string;
  location: string;
  category: SpeechCategory;
  occasion: string;
  background: string;
  excerpt: string[];
  significance: string;
  sourceInstitution: string;
  originalUrl: string;
  sourceIds: string[];
  readingTime: string;
  isVerbatim: boolean;
}

export type QuoteCategory =
  | 'Unity'
  | 'Faith'
  | 'Discipline'
  | 'Education'
  | 'Democracy'
  | 'Leadership'
  | 'National Responsibility';

export interface QuoteEntry {
  id: string;
  text: string;
  category: QuoteCategory;
  date: string;
  occasion: string;
  context: string;
  sourceId: string;
  verificationNote: string;
}

export interface VisionPillar {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  explanation: string[];
  historicalContext: string;
  interpretationNote: string;
  verifiedQuote?: {
    text: string;
    date: string;
    sourceId: string;
  };
  supportingSpeechId: string;
  sourceIds: string[];
}

export type GalleryCategory =
  | 'Early Life'
  | 'Education'
  | 'London'
  | 'Political Career'
  | 'Pakistan Movement'
  | 'Independence'
  | 'Constituent Assembly'
  | 'Final Years';

export interface GalleryPhoto {
  id: string;
  title: string;
  date: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  caption: string;
  attribution: string;
  license: string;
  commonsUrl: string;
  sourceId: string;
  aspect?: 'portrait' | 'landscape';
}

export type DocumentCategory =
  | 'Historical Letters'
  | 'Political Correspondence'
  | 'Pakistan Movement'
  | 'Constituent Assembly'
  | 'Official Publications'
  | 'Historical Speeches';

export interface ArchiveDocument {
  id: string;
  refCode: string;
  title: string;
  date: string;
  category: DocumentCategory;
  institution: string;
  description: string;
  significance: string;
  originalUrl: string;
  downloadAvailable: boolean;
  citationText: string;
  sourceIds: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceId: string;
  topic: string;
}

export interface SearchableItem {
  id: string;
  type: SourceCategory;
  title: string;
  subtitle: string;
  snippet: string;
  route: string;
  date?: string;
}
