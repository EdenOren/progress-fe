import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  output,
  OutputEmitterRef
} from '@angular/core';
import { MatButton } from '@angular/material/button';

import { ButtonAppearance, ButtonSize, ButtonType, Icon, IconSize } from '../enums/shared.enum';
import { IconComponent } from '../icon/icon.component';

/** Text button with an optional icon. Use Filled for only one button per screen. */
@Component({
  selector: 'app-button',
  imports: [MatButton, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.button--full-width]': 'fullWidth()'
  },
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {
  public readonly label: InputSignal<string> = input.required<string>();
  public readonly appearance: InputSignal<ButtonAppearance> = input<ButtonAppearance>(
    ButtonAppearance.Tonal
  );
  public readonly size: InputSignal<ButtonSize> = input<ButtonSize>(ButtonSize.Default);
  public readonly icon: InputSignal<Icon | null> = input<Icon | null>(null);
  public readonly type: InputSignal<ButtonType> = input<ButtonType>(ButtonType.Button);
  public readonly disabled: InputSignal<boolean> = input<boolean>(false);
  public readonly fullWidth: InputSignal<boolean> = input<boolean>(false);
  public readonly clicked: OutputEmitterRef<void> = output<void>();

  protected readonly IconSize: typeof IconSize = IconSize;

  protected onClick(): void {
    this.clicked.emit();
  }
}
