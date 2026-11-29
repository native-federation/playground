import { provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Mfe1Component } from './app/mfe1.component';

bootstrapApplication(Mfe1Component, { providers: [provideZonelessChangeDetection()] }).catch((err) =>
  console.error(err),
);
