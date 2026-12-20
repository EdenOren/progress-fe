import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
  Signal
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { AppRoute, Icon, IconSize, TileColor } from '../enums/shared.enum';
import { IconComponent } from '../icon/icon.component';

/** Big full-width link with an icon and a label. */
@Component({
  selector: 'app-action-tile',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './action-tile.component.html',
  styleUrl: './action-tile.component.scss'
})
export class ActionTileComponent {
  public readonly route: InputSignal<AppRoute> = input.required<AppRoute>();
  public readonly routeId: InputSignal<number | null> = input<number | null>(null);
  public readonly icon: InputSignal<Icon> = input.required<Icon>();
  public readonly label: InputSignal<string> = input.required<string>();
  public readonly color: InputSignal<TileColor> = input<TileColor>(TileColor.Primary);

  protected readonly IconSize: typeof IconSize = IconSize;
  protected readonly link: Signal<(string | number)[]> = computed(() => {
    const routeId: number | null = this.routeId();
    return routeId === null ? ['/', this.route()] : ['/', this.route(), routeId];
  });
}
