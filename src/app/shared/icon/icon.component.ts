import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  InputSignal,
  Signal
} from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

import { Icon, IconSize } from '../enums/shared.enum';
import { STROKE_WIDTH_BY_SIZE } from './icon.const';

/** Lucide icon. Without a label it is decorative and hidden from screen readers. */
@Component({
  selector: 'app-icon',
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'icon',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label()',
    '[attr.aria-hidden]': 'label() ? null : "true"'
  },
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss'
})
export class IconComponent {
  public readonly name: InputSignal<Icon> = input.required<Icon>();
  public readonly size: InputSignal<IconSize> = input<IconSize>(IconSize.Medium);
  public readonly label: InputSignal<string | null> = input<string | null>(null);

  protected readonly strokeWidth: Signal<number | undefined> = computed(() =>
    STROKE_WIDTH_BY_SIZE.get(this.size())
  );
}
