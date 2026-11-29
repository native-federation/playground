import { ChangeDetectionStrategy, Component, VERSION } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

@Component({
  selector: 'app-clock',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p>mfe2 rendered with Angular {{ version }}, ticks: {{ ticks() }}</p>`,
})
export class ClockComponent {
  protected readonly version = VERSION.full;
  // toSignal() calls inject(DestroyRef) through rxjs-interop's own copy of core's DI chunk.
  protected readonly ticks = toSignal(interval(1000), { initialValue: 0 });
}
