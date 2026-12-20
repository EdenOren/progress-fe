import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { ActionTileComponent } from '../../../../shared/action-tile/action-tile.component';
import { DAY_DATE_FORMAT } from '../../../../shared/consts/shared.const';
import { PageHeaderComponent } from '../../../../shared/page-header/page-header.component';
import { Greeting } from '../../enums/home.enum';
import { getGreeting } from '../../helpers/greeting.helper';
import { HomeAction } from '../../models/home.model';
import { HOME_ACTIONS } from './home-page.const';

@Component({
  selector: 'app-home-page',
  imports: [DatePipe, TranslatePipe, ActionTileComponent, PageHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  protected readonly today: Date = new Date();
  protected readonly greeting: Greeting = getGreeting(this.today);
  protected readonly actions: HomeAction[] = HOME_ACTIONS;
  protected readonly dateFormat: string = DAY_DATE_FORMAT;
}
