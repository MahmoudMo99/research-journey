import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith } from 'rxjs';

import { JournalEntry, JournalState } from '../models/journal.model';

@Injectable({
  providedIn: 'root',
})
export class JournalService {
  private readonly http = inject(HttpClient);

  readonly state = toSignal(
    this.http.get<JournalEntry[]>('data/research-journal.json').pipe(
      map((data): JournalState => ({
        status: 'ready',
        data,
      })),
      catchError(() => of<JournalState>({ status: 'error' })),
      startWith({ status: 'loading' } as const),
    ),
    { requireSync: true },
  );

  readonly entries = computed(() => {
    const state = this.state();

    if (state.status !== 'ready') return [];

    return [...state.data].sort((a, b) => b.date.localeCompare(a.date));
  });

  readonly latestEntries = computed(() => this.entries().slice(0, 3));
}
