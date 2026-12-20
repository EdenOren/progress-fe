import { importProvidersFrom } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { Dumbbell, LucideAngularModule, NotebookPen } from 'lucide-angular';

import { HomePageComponent } from './home-page.component';

describe('HomePageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [
        provideRouter([]),
        provideTranslateService(),
        importProvidersFrom(LucideAngularModule.pick({ Dumbbell, NotebookPen }))
      ]
    }).compileComponents();
  });

  it('links Workout to /workouts and Log day to /log/0', () => {
    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();
    const links: HTMLAnchorElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('a.action-tile')
    );
    expect(links.map((link) => link.querySelector('.action-tile__label')?.textContent)).toEqual([
      'HOME.WORKOUT.LABEL',
      'HOME.LOG_DAY.LABEL'
    ]);
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/workouts', '/log/0']);
  });
});
