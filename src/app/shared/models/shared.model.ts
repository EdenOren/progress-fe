import { Icon } from '../enums/shared.enum';

export interface IconLabel {
  icon: Icon | null;
  label: string;
}

export interface ConfirmDialogData {
  title: string;
  message?: string;
  confirmLabel: string;
  cancelLabel?: string;
}
