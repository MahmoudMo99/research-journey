import { Routes } from '@angular/router';
import { Home } from './features/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    pathMatch: 'full',
  },
  {
    path: 'journey',
    loadComponent: () => import('./features/journey/journey').then((m) => m.Journey),
  },
  {
    path: 'journal/:slug',
    loadComponent: () =>
      import('./features/journal/journal-details/journal-details').then((m) => m.JournalDetails),
  },
  {
    path: 'journal',
    loadComponent: () => import('./features/journal/journal').then((m) => m.Journal),
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
