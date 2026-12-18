import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
  Signal
} from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

import { SetStatus } from '../enums/shared.enum';
import { IconLabel } from '../models/shared.model';
import {
  DEFAULT_MARKER_SIZE,
  LARGE_ICON_SIZE,
  LARGE_MARKER_SIZE,
  SMALL_ICON_SIZE
} from './status-marker.const';

const STATUS_DISPLAY: Map<SetStatus, IconLabel> = new Map<SetStatus, IconLabel>([
  [SetStatus.Complete, { icon: 'circle-check', label: 'Complete' }],
  [SetStatus.Technical, { icon: 'arrow-up', label: 'Technical failure' }],
  [SetStatus.Muscle, { icon: 'biceps-flexed', label: 'Muscle failure' }],
  [SetStatus.Skip, { icon: 'chevrons-right', label: 'Skipped' }],
  [SetStatus.Todo, { icon: '', label: 'To do' }]
]);

/** Round marker that shows how a set ended. Always show the status as a word somewhere on the screen too. */
@Component({
  selector: 'app-status-marker',
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'img',
    '[attr.aria-label]': 'display()?.label',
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

  protected readonly SetStatus: typeof SetStatus = SetStatus;
  protected readonly display: Signal<IconLabel | undefined> = computed(() =>
    STATUS_DISPLAY.get(this.status())
  );
  protected readonly iconSize: Signal<number> = computed(() =>
    this.size() >= LARGE_MARKER_SIZE ? LARGE_ICON_SIZE : SMALL_ICON_SIZE
  );
}
