import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-research',
  imports: [TranslatePipe],
  templateUrl: './research.html',
  styleUrl: './research.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Research {
  protected readonly tasks = [
    {
      id: 'detection',
      number: '01',
      translationKey: 'research.tasks.detection',
    },
    {
      id: 'selection',
      number: '02',
      translationKey: 'research.tasks.selection',
    },
  ] as const;
}
