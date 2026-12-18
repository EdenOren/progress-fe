import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners
} from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  ArrowUp,
  BicepsFlexed,
  Check,
  ChevronRight,
  ChevronsRight,
  CircleCheck,
  Dumbbell,
  Flag,
  GlassWater,
  History,
  ListChecks,
  LucideAngularModule,
  NotebookPen,
  Pause,
  Pencil,
  Play,
  Plus,
  Ruler,
  Scale,
  Timer,
  X
} from 'lucide-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // Only the icons registered here can be used in templates (<lucide-icon name="dumbbell" />).
    importProvidersFrom(
      LucideAngularModule.pick({
        // home and workout
        Dumbbell,
        NotebookPen,
        History,
        Timer,
        Play,
        Pause,
        Check,
        Plus,
        Pencil,
        ListChecks,
        Flag,
        X,
        ChevronRight,
        // set statuses
        CircleCheck,
        ArrowUp,
        BicepsFlexed,
        ChevronsRight,
        // daily log
        Scale,
        GlassWater,
        Ruler
      })
    )
  ]
};
