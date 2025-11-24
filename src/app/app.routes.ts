// Importamos Routes y el Guard
import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { InicioComponent } from './inicio/inicio';
import { RegistrarCorteComponent } from './registrar-corte/registrar-corte';
import { GestionarUsuariosComponent } from './gestionar-usuarios/gestionar-usuarios';
import { authGuard } from './guards-auth-guard';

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
  
  // Gestionar Usuarios: PROTEGIDA con guard
  { 
    path: 'gestionar-usuarios', 
    component: GestionarUsuariosComponent,
    canActivate: [authGuard]
  },
  
  // Cualquier otra ruta: redirige al login
  { path: '**', redirectTo: '/login' }
];