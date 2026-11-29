import { ChangeDetectionStrategy, Component, signal, VERSION } from '@angular/core';

@Component({
  selector: 'app-mfe1',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p>mfe1 rendered with Angular {{ version }}, clicks: {{ clicks() }}</p>
    <button type="button" (click)="clicks.set(clicks() + 1)">click</button>`,
})
export class Mfe1Component {
  protected readonly version = VERSION.full;
  protected readonly clicks = signal(0);
}
