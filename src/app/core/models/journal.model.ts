import { LocalizedText } from './research.model';

export type JournalCategory = 'update' | 'reflection' | 'learning' | 'experiment' | 'publication';

export interface JournalEntry {
  slug: string;
  date: string;
  category: JournalCategory;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText[];
}

export type JournalState =
  { status: 'loading' } | { status: 'ready'; data: JournalEntry[] } | { status: 'error' };
