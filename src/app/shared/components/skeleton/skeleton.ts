import { ChangeDetectionStrategy, Component, input } from '@angular/core';

type SkeletonVariant = 'card' | 'roadmap' | 'event' | 'article';

@Component({
  selector: 'app-skeleton',
  imports: [],
  templateUrl: './skeleton.html',
  styleUrl: './skeleton.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skeleton {
  readonly variant = input<SkeletonVariant>('card');
}
