import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient, withInterceptors, withFetch } from '@angular/common/http';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { routes } from './app.routes';
import { HttpInterceptorFn } from '@angular/common/http';

/* 🔥 Logging Interceptor */
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('API Request:', req.url);
  return next(req);
};

/* 🚀 FINAL CONFIG */
export const appConfig: ApplicationConfig = {
  providers: [

    // ✅ Global error handling
    provideBrowserGlobalErrorListeners(),

    // ✅ Routing with smooth scroll
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled'
      })
    ),

    // ✅ HTTP Client (UPDATED 🔥)
    provideHttpClient(
      withFetch(), // ✅ FIXED SSR WARNING
      withInterceptors([loggingInterceptor])
    ),

    // ✅ SSR Hydration (keep this)
    provideClientHydration(withEventReplay())

  ]
};