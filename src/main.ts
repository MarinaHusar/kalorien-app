import { bootstrapApplication } from '@angular/platform-browser';
import {
  RouteReuseStrategy,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
  PreloadAllModules,
} from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular({ mode: 'ios' }),
    provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding()),
  ],
});
// Passt die Größe des Telefon-Rahmens an die Fensterhöhe an
function fitPhone() {
  const scale = Math.min(1, (window.innerHeight - 32) / 844);
  document.documentElement.style.setProperty('--phone-scale', String(scale));
}

fitPhone();
window.addEventListener('resize', fitPhone);
