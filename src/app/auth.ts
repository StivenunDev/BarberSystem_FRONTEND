// Importamos las herramientas necesarias
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

// @Injectable = Este servicio puede ser inyectado en otros componentes
@Injectable({
  providedIn: 'root' // Disponible en toda la aplicación
})
export class AuthService {

  // Constructor: Inyectamos Router
  constructor(private router: Router) {}

  // Método: Obtener el usuario actual del localStorage
  getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  }

  // Método: Obtener el token JWT
  getToken() {
    return localStorage.getItem('access_token');
  }

  // Método: Verificar si hay un usuario logueado
  isLoggedIn(): boolean {
    return !!this.getToken(); // !! convierte a boolean
  }

  // Método: Obtener el rol del usuario actual
  getUserRole(): string | null {
    const user = this.getCurrentUser();
    return user ? user.role : null;
  }

  // Método: Obtener el nombre del usuario actual
  getUserName(): string {
    const user = this.getCurrentUser();
    return user ? user.fullName : 'Usuario';
  }

  // Método: Verificar si el usuario es DUEÑO
  isDueno(): boolean {
    return this.getUserRole() === 'dueño';
  }

  // Método: Verificar si el usuario es RECEPCIONISTA
  isRecepcionista(): boolean {
    return this.getUserRole() === 'recepcionista';
  }

  // Método: Verificar si el usuario es BARBERO
  isBarbero(): boolean {
    return this.getUserRole() === 'barbero';
  }

  // Método: Cerrar sesión
  logout() {
    // Borramos todo del localStorage
    localStorage.removeItem('access_token');
    localStorage.removeItem('currentUser');
    
    // Redirigimos al login
    this.router.navigate(['/login']);
  }

  // Método: Verificar si el usuario tiene permiso para acceder a una ruta
  canAccessRoute(route: string): boolean {
    const role = this.getUserRole();
    
    if (!role) return false; // Si no hay usuario, no puede acceder

    // Definimos qué rutas puede ver cada rol
    const permissions = {
      'dueño': [
        '/inicio',
        '/registrar-corte',
        '/ver-cortes',
        '/reportes',
        '/gestionar-barberos',
        '/gestionar-servicios',
        '/gestionar-usuarios'
      ],
      'recepcionista': [
        '/registrar-corte',
        '/ver-cortes'
      ],
      'barbero': [
        '/mis-cortes' // Ruta especial para barberos
      ]
    };

    // Verificamos si el rol tiene permiso para esa ruta
    return (permissions[role as 'dueño' | 'recepcionista' | 'barbero'] || []).includes(route);
  }
}