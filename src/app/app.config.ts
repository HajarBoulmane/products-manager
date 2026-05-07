import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // Note: If you have provideZoneChangeDetection({ eventCoalescing: true }),
    // it requires zone.js to be imported in polyfills or main.ts.
  ],
};
