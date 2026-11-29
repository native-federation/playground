import { provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { ClockComponent } from './app/clock.component';

bootstrapApplication(ClockComponent, { providers: [provideZonelessChangeDetection()] }).catch((err) =>
  console.error(err),
);
