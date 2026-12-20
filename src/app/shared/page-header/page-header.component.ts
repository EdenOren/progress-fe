import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  output,
  OutputEmitterRef
} from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';

import { Icon } from '../enums/shared.enum';
import { IconComponent } from '../icon/icon.component';

/** Screen title with an optional subtitle and back button. Put page actions inside the tag. */
@Component({
  selector: 'app-page-header',
  imports: [MatIconButton, TranslatePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.scss'
})
export class PageHeaderComponent {
  public readonly title: InputSignal<string> = input.required<string>();
  public readonly subtitle: InputSignal<string> = input<string>('');
  public readonly showBack: InputSignal<boolean> = input<boolean>(false);
  public readonly back: OutputEmitterRef<void> = output<void>();

  protected readonly Icon: typeof Icon = Icon;

  protected onBackClick(): void {
    this.back.emit();
  }
}
