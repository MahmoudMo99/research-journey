import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { DOCUMENT } from '@angular/common';
import { ElementRef, viewChild } from '@angular/core';
import { JournalService } from '../../../core/services/journal.service';
import { LanguageService } from '../../../core/services/language.service';
import { SeoService } from '../../../core/services/seo.service';
import { formatResearchDate } from '../../../shared/utils/research-date.util';

import { ReadingProgressService } from '../../../core/services/reading-progress.service';

import { LucideClock } from '@lucide/angular';

import { Skeleton } from '../../../shared/components/skeleton/skeleton';
import { calculateReadingTime } from '../../../shared/utils/reading-time.util';
@Component({
  selector: 'app-journal-details',
  imports: [RouterLink, TranslatePipe, LucideClock, Skeleton],
  templateUrl: './journal-details.html',
  styleUrl: './journal-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JournalDetails {
  private readonly route = inject(ActivatedRoute);

  protected readonly journal = inject(JournalService);
  protected readonly lang = inject(LanguageService).language;
  protected readonly formatDate = formatResearchDate;

  private readonly seo = inject(SeoService);

  private readonly document = inject(DOCUMENT);

  private readonly readingProgress = inject(ReadingProgressService);

  private readonly articleElement = viewChild<ElementRef<HTMLElement>>('articleElement');

  protected readonly readingTime = computed(() => {
    const entry = this.entry();

    return entry ? calculateReadingTime(entry, this.lang()) : 0;
  });

  constructor() {
    effect(() => {
      this.seo.setArticle(this.entry(), this.slug(), this.journal.state().status);
    });

    effect((onCleanup) => {
      const article = this.articleElement()?.nativeElement;
      const window = this.document.defaultView;

      if (!this.entry() || !article || !window) {
        this.readingProgress.reset();
        return;
      }

      let frameId: number | null = null;

      const updateProgress = (): void => {
        frameId = null;

        const articleBottom = article.getBoundingClientRect().bottom + window.scrollY;

        const scrollableDistance = articleBottom - window.innerHeight;

        const progress = scrollableDistance > 0 ? (window.scrollY / scrollableDistance) * 100 : 100;

        this.readingProgress.setProgress(progress);
      };

      const scheduleUpdate = (): void => {
        if (frameId !== null) {
          return;
        }

        frameId = window.requestAnimationFrame(updateProgress);
      };

      window.addEventListener('scroll', scheduleUpdate, {
        passive: true,
      });

      window.addEventListener('resize', scheduleUpdate);

      window.addEventListener('animationend', scheduleUpdate);

      const resizeObserver = new ResizeObserver(scheduleUpdate);

      resizeObserver.observe(article);

      scheduleUpdate();

      onCleanup(() => {
        window.removeEventListener('scroll', scheduleUpdate);
        window.removeEventListener('resize', scheduleUpdate);
        window.removeEventListener('animationend', scheduleUpdate);

        resizeObserver.disconnect();

        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
        }

        this.readingProgress.reset();
      });
    });
  }

  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  protected readonly slug = computed(() => this.params().get('slug'));

  protected readonly entryIndex = computed(() =>
    this.journal.entries().findIndex((entry) => entry.slug === this.slug()),
  );

  protected readonly entry = computed(() => this.journal.entries()[this.entryIndex()] ?? null);

  protected readonly previousEntry = computed(() => {
    const index = this.entryIndex();

    return index >= 0 ? (this.journal.entries()[index + 1] ?? null) : null;
  });

  protected readonly nextEntry = computed(() => {
    const index = this.entryIndex();

    return index > 0 ? (this.journal.entries()[index - 1] ?? null) : null;
  });

  private readonly copyFeedback = signal<{
    slug: string | null;
    status: 'copied' | 'error';
  } | null>(null);

  protected readonly copyStatus = computed(() => {
    const feedback = this.copyFeedback();

    return feedback?.slug === this.slug() ? (feedback?.status ?? 'idle') : 'idle';
  });

  protected async copyLink(): Promise<void> {
    const slug = this.slug();

    try {
      await navigator.clipboard.writeText(window.location.href);

      this.copyFeedback.set({
        slug,
        status: 'copied',
      });
    } catch {
      this.copyFeedback.set({
        slug,
        status: 'error',
      });
    }
  }
}
