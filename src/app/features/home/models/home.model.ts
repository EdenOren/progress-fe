import { AppRoute, Icon, TileColor } from '../../../shared/enums/shared.enum';

export interface HomeAction {
  route: AppRoute;
  routeId: number | null;
  icon: Icon;
  color: TileColor;
  labelKey: string;
}
