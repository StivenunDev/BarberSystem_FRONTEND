// Importamos las herramientas necesarias
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// authGuard: Función que protege las rutas
export const authGuard: CanActivateFn = (route, state) => {
  
  // Inyectamos el Router para poder redirigir
  const router = inject(Router);
  
  // Verificamos si existe un usuario en localStorage
  const currentUser = localStorage.getItem('currentUser');
  
  // Si existe usuario (está logueado)
  if (currentUser) {
    console.log('Usuario logueado, acceso permitido');
    return true; // ✅ Permite el acceso
  }
  
  // Si NO existe usuario (no está logueado)
  console.log('Usuario NO logueado, redirigiendo al login');
  router.navigate(['/login']); // ❌ Redirige al login
  return false; // ❌ No permite el acceso
};