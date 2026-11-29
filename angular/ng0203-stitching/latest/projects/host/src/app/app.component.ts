import { ChangeDetectionStrategy, Component, VERSION } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>host (Angular {{ version }})</h1>
    <nav>
      <a routerLink="/mfe1">mfe1 (22.2.7, no rxjs-interop)</a> |
      <a routerLink="/mfe2">mfe2 (22.2.6, toSignal)</a>
    </nav>
    <router-outlet />
  `,
})
export class AppComponent {
  protected readonly version = VERSION.full;
}
