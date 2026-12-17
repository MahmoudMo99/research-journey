import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { JournalCategory } from '../../core/models/journal.model';
import { JournalService } from '../../core/services/journal.service';
import { LanguageService } from '../../core/services/language.service';
import { SeoService } from '../../core/services/seo.service';
import { JournalCard } from '../../shared/components/journal-card/journal-card';
import { Skeleton } from '../../shared/components/skeleton/skeleton';
type JournalFilter = 'all' | JournalCategory;

@Component({
  selector: 'app-journal',
  imports: [TranslatePipe, JournalCard, Skeleton],
  templateUrl: './journal.html',
  styleUrl: './journal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Journal {
  protected readonly journal = inject(JournalService);
  protected readonly lang = inject(LanguageService).language;

  protected readonly activeFilter = signal<JournalFilter>('all');
  protected readonly searchQuery = signal('');
  private readonly seo = inject(SeoService);

  constructor() {
    effect(() => this.seo.setPage('journal'));
  }

  protected readonly filters = computed<JournalFilter[]>(() => [
    'all',
    ...new Set(this.journal.entries().map((entry) => entry.category)),
  ]);

  protected readonly filteredEntries = computed(() => {
    const filter = this.activeFilter();
    const language = this.lang();
    const query = this.searchQuery().trim().toLowerCase();

    return this.journal.entries().filter((entry) => {
      const matchesCategory = filter === 'all' || entry.category === filter;

      const searchableText = `${entry.title[language]} ${entry.excerpt[language]}`.toLowerCase();

      const matchesSearch = searchableText.includes(query);

      return matchesCategory && matchesSearch;
    });
  });

  protected selectFilter(filter: JournalFilter): void {
    this.activeFilter.set(filter);
  }

  protected clearFilters(): void {
    this.activeFilter.set('all');
    this.searchQuery.set('');
  }
}
