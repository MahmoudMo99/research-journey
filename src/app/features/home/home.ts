import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';

import { SeoService } from '../../core/services/seo.service';

import { About } from './sections/about/about';
import { CurrentPhase } from './sections/current-phase/current-phase';
import { Hero } from './sections/hero/hero';
import { LatestUpdates } from './sections/latest-updates/latest-updates';
import { Milestones } from './sections/milestones/milestones';
import { Research } from './sections/research/research';

@Component({
  selector: 'app-home',
  imports: [Hero, CurrentPhase, Research, Milestones, LatestUpdates, About],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly seo = inject(SeoService);

  constructor() {
    effect(() => this.seo.setPage('home'));
  }
}
