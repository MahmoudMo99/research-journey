import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { JournalService } from '../../../../core/services/journal.service';
import { JournalCard } from '../../../../shared/components/journal-card/journal-card';

@Component({
  selector: 'app-latest-updates',
  imports: [RouterLink, TranslatePipe, JournalCard],
  templateUrl: './latest-updates.html',
  styleUrl: './latest-updates.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LatestUpdates {
  protected readonly journal = inject(JournalService);
}
