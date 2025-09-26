import {ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, isDevMode} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import {provideStore} from '@ngrx/store';
import {provideEffects} from '@ngrx/effects';
import {counterReduce} from './core/store/counter/counter.reduce';
import {CounterEffect} from './core/store/counter/counter.effect';
import {userReducer} from './core/store/user/user.reducer';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import {provideHttpClient} from '@angular/common/http';
import {productsReducer} from './core/store/product/product.reducer';
import {ProductEffects} from './core/store/product/product.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStore({
        counter: counterReduce,
        users: userReducer,
      products:productsReducer
    }),
    provideEffects([
        CounterEffect,
      ProductEffects
    ]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
]
};
