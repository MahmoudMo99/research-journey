import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../../../core/services/language.service';
import { ResearchService } from '../../../../core/services/research.service';
import { Skeleton } from '../../../../shared/components/skeleton/skeleton';

@Component({
  selector: 'app-current-phase',
  imports: [RouterLink, TranslatePipe, Skeleton],
  templateUrl: './current-phase.html',
  styleUrl: './current-phase.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CurrentPhase {
  protected readonly research = inject(ResearchService);
  protected readonly lang = inject(LanguageService).language;
}
