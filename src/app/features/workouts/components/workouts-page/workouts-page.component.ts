import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-workouts-page',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './workouts-page.component.html',
  styleUrl: './workouts-page.component.scss'
})
export class WorkoutsPageComponent {}
