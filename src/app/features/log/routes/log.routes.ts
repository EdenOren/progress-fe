import { Routes } from '@angular/router';

export const LOG_ROUTES: Routes = [
  {
    path: ':id',
    loadComponent: () =>
      import('../components/log-page/log-page.component').then((m) => m.LogPageComponent)
  }
];
