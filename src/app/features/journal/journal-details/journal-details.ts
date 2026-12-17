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

import { JournalService } from '../../../core/services/journal.service';
import { LanguageService } from '../../../core/services/language.service';
import { SeoService } from '../../../core/services/seo.service';
import { formatResearchDate } from '../../../shared/utils/research-date.util';
@Component({
  selector: 'app-journal-details',
  imports: [RouterLink, TranslatePipe],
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

  constructor() {
    effect(() => {
      this.seo.setArticle(this.entry(), this.slug(), this.journal.state().status);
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
