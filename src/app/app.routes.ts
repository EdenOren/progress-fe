import { Routes } from '@angular/router';

import { AppRoute } from './shared/enums/shared.enum';

export const routes: Routes = [
  {
    path: AppRoute.Home,
    pathMatch: 'full',
    loadChildren: () => import('./features/home/routes/home.routes').then((m) => m.HOME_ROUTES)
  },
  {
    path: AppRoute.Workouts,
    loadChildren: () =>
      import('./features/workouts/routes/workouts.routes').then((m) => m.WORKOUTS_ROUTES)
  },
  {
    path: AppRoute.Log,
    loadChildren: () => import('./features/log/routes/log.routes').then((m) => m.LOG_ROUTES)
  },
  { path: '**', redirectTo: AppRoute.Home }
];
