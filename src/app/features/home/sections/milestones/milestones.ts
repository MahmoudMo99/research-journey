import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../../../core/services/language.service';
import { ResearchService } from '../../../../core/services/research.service';
import { Skeleton } from '../../../../shared/components/skeleton/skeleton';
import { formatResearchDate } from '../../../../shared/utils/research-date.util';

@Component({
  selector: 'app-milestones',
  imports: [RouterLink, TranslatePipe, Skeleton],
  templateUrl: './milestones.html',
  styleUrl: './milestones.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Milestones {
  protected readonly research = inject(ResearchService);
  protected readonly lang = inject(LanguageService).language;

  protected readonly formatDate = formatResearchDate;
}
