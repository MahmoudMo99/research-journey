import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { RouterLink } from '@angular/router';
import { JournalEntry } from '../../../core/models/journal.model';
import { LanguageService } from '../../../core/services/language.service';
import { formatResearchDate } from '../../utils/research-date.util';
@Component({
  selector: 'app-journal-card',
  imports: [TranslatePipe, RouterLink],
  templateUrl: './journal-card.html',
  styleUrl: './journal-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JournalCard {
  readonly entry = input.required<JournalEntry>();

  protected readonly lang = inject(LanguageService).language;
  protected readonly formatDate = formatResearchDate;
}
