import { Language } from './language.model';

export type LocalizedText = Record<Language, string>;

export type TimelineEventType =
  'research' | 'decision' | 'planning' | 'achievement' | 'experiment' | 'publication';

export interface ResearchPhase {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ResearchMilestone {
  title: LocalizedText;
  targetDate: LocalizedText;
}

export interface ResearchTimelineEntry {
  id: string;
  date: string;
  type: TimelineEventType;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ResearchProgress {
  currentPhaseId: string;
  phases: ResearchPhase[];
  nextMilestone: ResearchMilestone | null;
  timeline: ResearchTimelineEntry[];
}

export type ResearchProgressState =
  { status: 'loading' } | { status: 'ready'; data: ResearchProgress } | { status: 'error' };
