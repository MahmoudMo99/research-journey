import { JournalEntry } from '../../core/models/journal.model';
import { Language } from '../../core/models/language.model';

const WORDS_PER_MINUTE: Record<Language, number> = {
  en: 230,
  ar: 180,
};

export function calculateReadingTime(entry: JournalEntry, language: Language): number {
  const text = [
    entry.title[language],
    entry.excerpt[language],
    ...entry.content.map((paragraph) => paragraph[language]),
  ].join(' ');

  const words = text.match(/[\p{L}\p{N}\p{M}]+/gu) ?? [];

  return Math.max(1, Math.ceil(words.length / WORDS_PER_MINUTE[language]));
}
