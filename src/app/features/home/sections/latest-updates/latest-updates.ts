import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { JournalService } from '../../../../core/services/journal.service';
import { JournalCard } from '../../../../shared/components/journal-card/journal-card';
import { Skeleton } from '../../../../shared/components/skeleton/skeleton';

@Component({
  selector: 'app-latest-updates',
  imports: [RouterLink, TranslatePipe, JournalCard, Skeleton],
  templateUrl: './latest-updates.html',
  styleUrl: './latest-updates.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LatestUpdates {
  protected readonly journal = inject(JournalService);
}
