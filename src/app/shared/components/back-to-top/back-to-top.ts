import { DOCUMENT } from '@angular/common';
import { afterNextRender, ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { LucideArrowUp } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-back-to-top',
  imports: [LucideArrowUp, TranslatePipe],
  templateUrl: './back-to-top.html',
  styleUrl: './back-to-top.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onScroll()',
  },
})
export class BackToTop {
  private readonly document = inject(DOCUMENT);

  private readonly scrollThreshold = 400;

  protected readonly isVisible = signal(false);

  constructor() {
    afterNextRender(() => this.onScroll());
  }

  protected onScroll(): void {
    const scrollY = this.document.defaultView?.scrollY ?? 0;

    this.isVisible.set(scrollY > this.scrollThreshold);
  }

  protected scrollToTop(): void {
    const window = this.document.defaultView;

    if (!window) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.document.getElementById('main-content')?.focus({ preventScroll: true });

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'instant' : 'smooth',
    });
  }
}
