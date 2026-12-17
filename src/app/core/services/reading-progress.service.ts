import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ReadingProgressService {
  private readonly progressState = signal<number | null>(null);

  readonly progress = this.progressState.asReadonly();

  setProgress(value: number): void {
    this.progressState.set(Math.round(Math.min(100, Math.max(0, value))));
  }

  reset(): void {
    this.progressState.set(null);
  }
}
