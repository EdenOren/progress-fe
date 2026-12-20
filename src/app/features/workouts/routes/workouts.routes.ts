import { Routes } from '@angular/router';

export const WORKOUTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../components/workouts-page/workouts-page.component').then(
        (m) => m.WorkoutsPageComponent
      )
  }
];
