import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';

import { DialogService } from './dialog.service';

describe('DialogService', () => {
  const openConfirm = (closeResult: boolean | undefined): boolean | undefined => {
    TestBed.configureTestingModule({
      providers: [
        { provide: MatDialog, useValue: { open: () => ({ afterClosed: () => of(closeResult) }) } }
      ]
    });
    let confirmed: boolean | undefined;
    TestBed.inject(DialogService)
      .confirm({ title: 'End workout?', confirmLabel: 'End workout' })
      .subscribe((result: boolean) => (confirmed = result));
    return confirmed;
  };

  it('emits true when the user confirms', () => {
    expect(openConfirm(true)).toBe(true);
  });

  it('emits false when the user cancels', () => {
    expect(openConfirm(false)).toBe(false);
  });

  it('emits false when the dialog closes with no result', () => {
    expect(openConfirm(undefined)).toBe(false);
  });
});
