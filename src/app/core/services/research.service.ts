import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith } from 'rxjs';

import { ResearchProgress, ResearchProgressState } from '../models/research.model';

@Injectable({
  providedIn: 'root',
})
export class ResearchService {
  private readonly http = inject(HttpClient);

  readonly state = toSignal(
    this.http.get<ResearchProgress>('data/research-progress.json').pipe(
      map((data): ResearchProgressState => ({
        status: 'ready',
        data,
      })),
      catchError(() => of<ResearchProgressState>({ status: 'error' })),
      startWith({ status: 'loading' } as const),
    ),
    { requireSync: true },
  );

  readonly currentPhase = computed(() => {
    const state = this.state();

    if (state.status !== 'ready') return null;

    const { phases, currentPhaseId, nextMilestone } = state.data;

    const index = phases.findIndex((phase) => phase.id === currentPhaseId);

    if (index === -1) return null;

    return {
      phase: phases[index],
      index,
      number: index + 1,
      total: phases.length,
      phases,
      nextMilestone,
    };
  });

  readonly timeline = computed(() => {
    const state = this.state();

    return state.status === 'ready' ? [...state.data.timeline].reverse() : [];
  });

  readonly recentMilestones = computed(() => this.timeline().slice(0, 3));
}
