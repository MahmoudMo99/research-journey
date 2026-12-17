import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { SOCIAL_LINKS } from '../../../../core/constants/social-links';

@Component({
  selector: 'app-about',
  imports: [TranslatePipe],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly socialLinks = SOCIAL_LINKS;

  protected readonly background = [
    {
      id: 'engineering',
      label: 'about.background.engineering',
    },
    {
      id: 'research',
      label: 'about.background.research',
    },
    {
      id: 'interests',
      label: 'about.background.interests',
    },
  ] as const;
}
