import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { AppRoute } from '../../../../shared/enums/shared.enum';
import { PageHeaderComponent } from '../../../../shared/page-header/page-header.component';

@Component({
  selector: 'app-log-page',
  imports: [TranslatePipe, PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './log-page.component.html',
  styleUrl: './log-page.component.scss'
})
export class LogPageComponent {
  private readonly router: Router = inject(Router);

  protected goHome(): void {
    void this.router.navigate(['/', AppRoute.Home]);
  }
}
