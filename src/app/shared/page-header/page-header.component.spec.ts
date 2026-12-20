import { importProvidersFrom } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';

import { PageHeaderComponent } from './page-header.component';

describe('PageHeaderComponent', () => {
  let fixture: ComponentFixture<PageHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageHeaderComponent],
      providers: [
        provideTranslateService(),
        importProvidersFrom(LucideAngularModule.pick({ ArrowLeft }))
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(PageHeaderComponent);
    fixture.componentRef.setInput('title', 'Workouts');
  });

  it('shows the title and no back button by default', () => {
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('.page-header__title')?.textContent).toBe('Workouts');
    expect(element.querySelector('.page-header__back')).toBeNull();
    expect(element.querySelector('.page-header__subtitle')).toBeNull();
  });

  it('emits back when the back button is clicked', () => {
    fixture.componentRef.setInput('showBack', true);
    fixture.detectChanges();
    const backSpy = vi.fn();
    fixture.componentInstance.back.subscribe(backSpy);
    fixture.nativeElement.querySelector('.page-header__back').click();
    expect(backSpy).toHaveBeenCalledOnce();
  });
});
