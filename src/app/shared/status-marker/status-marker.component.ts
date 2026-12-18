import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

export type SetStatus = 'complete' | 'technical' | 'muscle' | 'skip' | 'todo';

const META: Record<SetStatus, { icon: string; label: string }> = {
  complete: { icon: 'circle-check', label: 'Complete' },
  technical: { icon: 'arrow-up', label: 'Technical failure' },
  muscle: { icon: 'biceps-flexed', label: 'Muscle failure' },
  skip: { icon: 'chevrons-right', label: 'Skipped' },
  todo: { icon: '', label: 'To do' },
};

/** Round marker showing how a set ended. Always pair it with a visible word somewhere on screen. */
@Component({
  selector: 'app-status-marker',
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'img',
    '[attr.aria-label]': 'meta().label',
    '[class]': '"marker " + status()',
    '[style.--size.px]': 'size()',
  },
  template: `
    @if (status() === 'todo') {
      <span class="number-md">{{ setNumber() }}</span>
    } @else {
      <lucide-icon [name]="meta().icon" [size]="size() >= 48 ? 24 : 20" />
    }
  `,
  styles: `
    :host {
      inline-size: var(--size); block-size: var(--size);
      border-radius: var(--app-radius-full);
      display: inline-grid; place-items: center; flex: none; box-sizing: border-box;
    }
    :host(.complete)  { background: var(--app-status-complete);  color: var(--app-on-status-complete); }
    :host(.technical) { background: var(--app-status-technical); color: var(--app-on-status-technical); }
    :host(.muscle)    { background: var(--app-status-muscle);    color: var(--app-on-status-muscle); }
    :host(.skip)      { background: var(--app-status-skip);      color: var(--app-on-status-skip);
                        border: 2px dashed var(--mat-sys-outline); }
    :host(.todo)      { color: var(--mat-sys-on-surface-variant); border: 2px solid var(--mat-sys-outline); }
  `,
})
export class StatusMarkerComponent {
  readonly status = input.required<SetStatus>();
  /** 40 in set rows, 48 in the pre-summary. */
  readonly size = input(40);
  /** Shown inside the To do marker. */
  readonly setNumber = input<number | null>(null);
  protected readonly meta = computed(() => META[this.status()]);
}
