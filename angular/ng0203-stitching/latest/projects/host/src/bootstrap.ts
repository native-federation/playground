import { provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { NativeFederationResult } from '@softarc/native-federation-orchestrator';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

export const bootstrap = (nf: NativeFederationResult) =>
  bootstrapApplication(AppComponent, {
    providers: [provideZonelessChangeDetection(), provideRouter(routes(nf))],
  }).catch((err) => console.error(err));
