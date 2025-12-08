// Importamos Routes y el Guard
import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { InicioComponent } from './inicio/inicio';
import { RegistrarCorteComponent } from './registrar-corte/registrar-corte';
import { GestionarUsuariosComponent } from './gestionar-usuarios/gestionar-usuarios';
import { GestionarBarberosComponent } from './gestionar-barberos/gestionar-barberos';
import { GestionarServiciosComponent } from './gestionar-servicios/gestionar-servicios';
import { authGuard } from './guards-auth-guard';
import { VerCortesComponent } from './ver-cortes/ver-cortes';
import { ReportesComponent } from './reportes/reportes';
import { MisCortesComponent } from './mis-cortes/mis-cortes';

// Definimos las rutas
export const routes: Routes = [
  // Ruta por defecto
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  
  // Login: NO necesita guard (es pública)
  { path: 'login', component: LoginComponent },
  
  // Inicio: PROTEGIDA con guard
  { 
    path: 'inicio', 
    component: InicioComponent,
    canActivate: [authGuard]
  },
  
  // Registrar Corte: PROTEGIDA con guard
  { 
    path: 'registrar-corte', 
    component: RegistrarCorteComponent,
    canActivate: [authGuard]
  },

  // Ver Cortes: PROTEGIDA con guard
  {
    path: 'ver-cortes',
    component: VerCortesComponent,
    canActivate: [authGuard]
  },

  // Reportes: PROTEGIDA con guard
  {
    path: 'reportes',
    component: ReportesComponent,
    canActivate: [authGuard]
  },

  // Gestionar Barberos: PROTEGIDA con guard
  {
    path: 'gestionar-barberos',
    component: GestionarBarberosComponent,
    canActivate: [authGuard]
  },

  // Gestionar Servicios: PROTEGIDA con guard
  {
    path: 'gestionar-servicios',
    component: GestionarServiciosComponent,
    canActivate: [authGuard]
  },
  
  // Gestionar Usuarios: PROTEGIDA con guard
  { 
    path: 'gestionar-usuarios', 
    component: GestionarUsuariosComponent,
    canActivate: [authGuard]
  },

  // Mis Cortes (para barberos): PROTEGIDA con guard
  {
    path: 'mis-cortes',
    component: MisCortesComponent,
    canActivate: [authGuard]
  },

  // Cualquier otra ruta: redirige al login
  { path: '**', redirectTo: '/login' },
];