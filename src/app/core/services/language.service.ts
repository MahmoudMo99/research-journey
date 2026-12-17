import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

import { Direction, Language } from '../models/language.model';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly translate = inject(TranslateService);

  private readonly storageKey = 'research-journey.language';
  private readonly initialLanguage = this.readPreference();

  readonly language = computed<Language>(() => {
    const current = this.translate.currentLang();

    return current === 'ar' || current === 'en' ? current : this.initialLanguage;
  });

  readonly isArabic = computed(() => this.language() === 'ar');

  readonly direction = computed<Direction>(() => (this.isArabic() ? 'rtl' : 'ltr'));

  constructor() {
    effect(() => {
      const language = this.language();
      const root = this.document.documentElement;

      root.lang = language;
      root.dir = this.direction();

      this.savePreference(language);
    });
  }

  async initialize(): Promise<void> {
    this.translate.addLangs(['en', 'ar']);

    await firstValueFrom(this.translate.use(this.initialLanguage));
  }

  setLanguage(language: Language): void {
    if (this.language() === language) return;

    this.translate.use(language).subscribe({
      error: (error) => console.error('Failed to load language:', error),
    });
  }

  toggleLanguage(): void {
    this.setLanguage(this.isArabic() ? 'en' : 'ar');
  }

  private readPreference(): Language {
    try {
      return localStorage.getItem(this.storageKey) === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  }

  private savePreference(language: Language): void {
    try {
      localStorage.setItem(this.storageKey, language);
    } catch {
      return;
    }
  }
}
