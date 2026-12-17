import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideHouse } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, TranslatePipe, LucideHouse],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  private readonly seo = inject(SeoService);

  constructor() {
    effect(() => this.seo.setNotFound());
  }
}
