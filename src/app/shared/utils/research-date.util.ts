import { Language } from '../../core/models/language.model';

export function formatResearchDate(date: string, language: Language): string {
  const hasDay = date.length === 10;

  const value = new Date(`${hasDay ? date : `${date}-01`}T00:00:00Z`);

  return new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: hasDay ? 'numeric' : undefined,
    timeZone: 'UTC',
  }).format(value);
}
