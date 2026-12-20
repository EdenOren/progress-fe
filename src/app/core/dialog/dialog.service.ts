import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { map, Observable } from 'rxjs';

import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogData } from '../../shared/models/shared.model';

@Injectable({ providedIn: 'root' })
export class DialogService {
  private readonly dialog: MatDialog = inject(MatDialog);

  /** Emits true if the user confirms, and false on cancel, Escape or a click outside. */
  public confirm(data: ConfirmDialogData): Observable<boolean> {
    return this.dialog
      .open<ConfirmDialogComponent, ConfirmDialogData, boolean>(ConfirmDialogComponent, { data })
      .afterClosed()
      .pipe(map((confirmed: boolean | undefined) => confirmed === true));
  }
}
