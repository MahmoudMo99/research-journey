import { DOCUMENT } from '@angular/common';
import { computed, DestroyRef, effect, inject, Injectable, signal } from '@angular/core';

import { ResolvedTheme, ThemeMode } from '../models/theme.model';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly storageKey = 'research-journey.theme';
  private readonly systemQuery = window.matchMedia('(prefers-color-scheme: dark)');

  private readonly preference = signal<ThemeMode>(this.readPreference());

  private readonly systemTheme = signal<ResolvedTheme>(this.systemQuery.matches ? 'dark' : 'light');

  readonly mode = this.preference.asReadonly();

  readonly resolvedTheme = computed<ResolvedTheme>(() => {
    const mode = this.mode();

    return mode === 'system' ? this.systemTheme() : mode;
  });

  readonly isDark = computed(() => this.resolvedTheme() === 'dark');

  constructor() {
    const listener = (event: MediaQueryListEvent) => {
      this.systemTheme.set(event.matches ? 'dark' : 'light');
    };

    this.systemQuery.addEventListener('change', listener);

    this.destroyRef.onDestroy(() => {
      this.systemQuery.removeEventListener('change', listener);
    });

    effect(() => {
      this.document.documentElement.dataset['theme'] = this.resolvedTheme();
    });
  }

  setTheme(mode: ThemeMode): void {
    this.preference.set(mode);

    try {
      localStorage.setItem(this.storageKey, mode);
    } catch {
      return;
    }
  }

  private readPreference(): ThemeMode {
    try {
      const mode = localStorage.getItem(this.storageKey);

      return mode === 'light' || mode === 'dark' || mode === 'system' ? mode : 'system';
    } catch {
      return 'system';
    }
  }
}
