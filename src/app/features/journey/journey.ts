import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { TimelineEventType } from '../../core/models/research.model';
import { LanguageService } from '../../core/services/language.service';
import { ResearchService } from '../../core/services/research.service';
import { SeoService } from '../../core/services/seo.service';
import { Skeleton } from '../../shared/components/skeleton/skeleton';
import { formatResearchDate } from '../../shared/utils/research-date.util';
type JourneyFilter = 'all' | TimelineEventType;

@Component({
  selector: 'app-journey',
  imports: [TranslatePipe, Skeleton],
  templateUrl: './journey.html',
  styleUrl: './journey.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Journey {
  protected readonly research = inject(ResearchService);
  protected readonly lang = inject(LanguageService).language;

  protected readonly formatDate = formatResearchDate;

  protected readonly activeFilter = signal<JourneyFilter>('all');

  private readonly seo = inject(SeoService);

  constructor() {
    effect(() => this.seo.setPage('journey'));
  }

  protected readonly filters = computed<JourneyFilter[]>(() => [
    'all',
    ...new Set(this.research.timeline().map((entry) => entry.type)),
  ]);

  protected readonly filteredEntries = computed(() => {
    const entries = this.research.timeline();
    const filter = this.activeFilter();

    return filter === 'all' ? entries : entries.filter((entry) => entry.type === filter);
  });

  protected selectFilter(filter: JourneyFilter): void {
    this.activeFilter.set(filter);
  }

  protected getPhaseStatus(index: number, currentIndex: number) {
    if (index < currentIndex) return 'completed';
    if (index === currentIndex) return 'inProgress';

    return 'upcoming';
  }
}
