import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
  Signal
} from '@angular/core';
import { translate } from '@ngx-translate/core';

import { Icon, IconSize, SetStatus } from '../enums/shared.enum';
import { IconComponent } from '../icon/icon.component';
import { IconLabel } from '../models/shared.model';
import {
  DEFAULT_MARKER_ICON_SIZE,
  DEFAULT_MARKER_SIZE,
  LARGE_MARKER_ICON_SIZE,
  LARGE_MARKER_SIZE
} from './status-marker.const';

const STATUS_DISPLAY: Map<SetStatus, IconLabel> = new Map<SetStatus, IconLabel>([
  [SetStatus.Complete, { icon: Icon.CircleCheck, label: 'SET_STATUS.COMPLETE' }],
  [SetStatus.Technical, { icon: Icon.ArrowUp, label: 'SET_STATUS.TECHNICAL' }],
  [SetStatus.Muscle, { icon: Icon.BicepsFlexed, label: 'SET_STATUS.MUSCLE' }],
  [SetStatus.Skip, { icon: Icon.ChevronsRight, label: 'SET_STATUS.SKIP' }],
  [SetStatus.Todo, { icon: null, label: 'SET_STATUS.TODO' }]
]);

/** Round marker that shows how a set ended. Always show the status as a word somewhere on the screen too. */
@Component({
  selector: 'app-status-marker',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'img',
    '[attr.aria-label]': 'ariaLabel()',
    '[class]': '"status-marker status-marker--" + status()',
    '[style.--size.px]': 'size()'
  },
  templateUrl: './status-marker.component.html',
  styleUrl: './status-marker.component.scss'
})
export class StatusMarkerComponent {
  public readonly status: InputSignal<SetStatus> = input.required<SetStatus>();
  public readonly size: InputSignal<number> = input<number>(DEFAULT_MARKER_SIZE);
  public readonly setNumber: InputSignal<number | null> = input<number | null>(null);

  protected readonly display: Signal<IconLabel | undefined> = computed(() =>
    STATUS_DISPLAY.get(this.status())
  );
  protected readonly ariaLabel: Signal<string> = translate(() => this.display()?.label ?? '');
  protected readonly iconSize: Signal<IconSize> = computed(() =>
    this.size() >= LARGE_MARKER_SIZE ? LARGE_MARKER_ICON_SIZE : DEFAULT_MARKER_ICON_SIZE
  );
}
