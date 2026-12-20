import { NEW_ITEM_ID } from '../../../../shared/consts/shared.const';
import { AppRoute, Icon, TileColor } from '../../../../shared/enums/shared.enum';
import { HomeAction } from '../../models/home.model';

export const HOME_ACTIONS: HomeAction[] = [
  {
    route: AppRoute.Workouts,
    routeId: null,
    icon: Icon.Dumbbell,
    color: TileColor.Primary,
    labelKey: 'HOME.WORKOUT.LABEL'
  },
  {
    route: AppRoute.Log,
    routeId: NEW_ITEM_ID,
    icon: Icon.NotebookPen,
    color: TileColor.Secondary,
    labelKey: 'HOME.LOG_DAY.LABEL'
  }
];
