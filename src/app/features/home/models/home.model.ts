import { AppRoute, Icon, TileColor } from '../../../shared/enums/shared.enum';

/** label is a translation key. */
export interface HomeAction {
  route: AppRoute;
  routeId: number | null;
  icon: Icon;
  color: TileColor;
  label: string;
}
