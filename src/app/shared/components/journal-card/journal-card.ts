import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideClock } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { JournalEntry } from '../../../core/models/journal.model';
import { LanguageService } from '../../../core/services/language.service';
import { calculateReadingTime } from '../../utils/reading-time.util';
import { formatResearchDate } from '../../utils/research-date.util';

@Component({
  selector: 'app-journal-card',
  imports: [TranslatePipe, RouterLink, LucideClock],
  templateUrl: './journal-card.html',
  styleUrl: './journal-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JournalCard {
  readonly entry = input.required<JournalEntry>();

  protected readonly lang = inject(LanguageService).language;
  protected readonly formatDate = formatResearchDate;

  protected readonly readingTime = computed(() => calculateReadingTime(this.entry(), this.lang()));
}
