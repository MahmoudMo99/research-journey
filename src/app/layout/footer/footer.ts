import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { SOCIAL_LINKS } from '../../core/constants/social-links';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly currentYear = new Date().getFullYear();

  protected readonly socialLinks = SOCIAL_LINKS;

  protected readonly navigation = [
    { path: '/', label: 'nav.home' },
    { path: '/journey', label: 'nav.journey' },
    { path: '/journal', label: 'nav.journal' },
  ] as const;
}
