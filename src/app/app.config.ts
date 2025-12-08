// Importamos las herramientas necesarias
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; // ← NUEVO

import { routes } from './app.routes';

// Configuración de la aplicación
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes),
    provideHttpClient() // ← NUEVO - Permite hacer peticiones HTTP
  ]
};