import { Type } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeFederationResult } from '@softarc/native-federation-orchestrator';

export const routes = ({ loadRemoteModule }: NativeFederationResult): Routes => [
  {
    path: 'mfe1',
    loadComponent: () =>
      loadRemoteModule<{ Mfe1Component: Type<unknown> }>('mfe1', './Component').then((m) => m.Mfe1Component),
  },
  {
    path: 'mfe2',
    loadComponent: () =>
      loadRemoteModule<{ ClockComponent: Type<unknown> }>('mfe2', './Component').then((m) => m.ClockComponent),
  },
];
