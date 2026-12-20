import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonComponent } from './button.component';

describe('ButtonComponent', () => {
  let fixture: ComponentFixture<ButtonComponent>;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ButtonComponent] }).compileComponents();
    fixture = TestBed.createComponent(ButtonComponent);
    fixture.componentRef.setInput('label', 'Save day');
    fixture.detectChanges();
    button = fixture.nativeElement.querySelector('button');
  });

  it('shows the label and emits clicked on click', () => {
    const clickedSpy = vi.fn();
    fixture.componentInstance.clicked.subscribe(clickedSpy);
    button.click();
    expect(button.textContent?.trim()).toBe('Save day');
    expect(button.type).toBe('button');
    expect(clickedSpy).toHaveBeenCalledOnce();
  });

  it('does not emit clicked when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const clickedSpy = vi.fn();
    fixture.componentInstance.clicked.subscribe(clickedSpy);
    button.click();
    expect(clickedSpy).not.toHaveBeenCalled();
  });
});
