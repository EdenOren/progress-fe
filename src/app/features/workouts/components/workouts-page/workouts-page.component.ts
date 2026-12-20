import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { AppRoute } from '../../../../shared/enums/shared.enum';
import { PageHeaderComponent } from '../../../../shared/page-header/page-header.component';

@Component({
  selector: 'app-workouts-page',
  imports: [TranslatePipe, PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './workouts-page.component.html',
  styleUrl: './workouts-page.component.scss'
})
export class WorkoutsPageComponent {
  private readonly router: Router = inject(Router);

  protected goHome(): void {
    void this.router.navigate(['/', AppRoute.Home]);
  }
}
