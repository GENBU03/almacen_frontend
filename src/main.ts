import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { JwtInterceptor } from './app/interceptors/jwt-interceptor';

bootstrapApplication(App, {
  providers: [
    provideHttpClient(
      withInterceptors([JwtInterceptor]) // 🔥 AQUÍ está la clave
    ),
    provideRouter(routes)
  ]
}).catch(err => console.error(err));