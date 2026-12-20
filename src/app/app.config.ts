import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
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
import {
  DEFAULT_LANGUAGE,
  TRANSLATIONS_FILE_TYPE,
  TRANSLATIONS_PATH
} from './shared/consts/shared.const';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: TRANSLATIONS_PATH,
        suffix: TRANSLATIONS_FILE_TYPE
      }),
      lang: DEFAULT_LANGUAGE,
      fallbackLang: DEFAULT_LANGUAGE
    }),
    // Only the icons registered here can be used. Keep this list the same as the Icon enum.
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
