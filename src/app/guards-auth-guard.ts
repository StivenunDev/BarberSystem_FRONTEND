// Importamos las herramientas necesarias
import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';

// authGuard: Función que protege las rutas
export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  
  // Inyectamos el Router para poder redirigir
  const router = inject(Router);
  
  // Verificamos si existe un usuario en localStorage
  const currentUser = localStorage.getItem('currentUser');
  
  // Si NO hay usuario (no está logueado)
  if (!currentUser) {
    console.log('Usuario NO logueado, redirigiendo al login');
    router.navigate(['/login']);
    return false;
  }
  
  // Si hay usuario, obtenemos su rol
  const user = JSON.parse(currentUser);
  const userRole = user.role;
  const requestedPath = route.routeConfig?.path;
  
  console.log('Usuario:', user.username, 'Rol:', userRole, 'Ruta:', requestedPath);
  
  // Definimos qué rutas puede acceder cada rol
  const permissions: { [key: string]: string[] } = {
    'dueño': [
      'inicio',
      'registrar-corte',
      'ver-cortes',
      'reportes',
      'gestionar-barberos',
      'gestionar-servicios',
      'gestionar-usuarios'
    ],
    'recepcionista': [
      'registrar-corte',
      'ver-cortes'
    ],
    'barbero': [
      'mis-cortes'
    ]
  };
  
  // Verificamos si el rol tiene permiso para la ruta
  const allowedRoutes = permissions[userRole] || [];
  
  if (requestedPath && allowedRoutes.includes(requestedPath)) {
    console.log('✅ Acceso permitido a:', requestedPath);
    return true; // ✅ Permite el acceso
  }
  
  // Si NO tiene permiso, redirigimos según el rol
  console.log('❌ Acceso denegado a:', requestedPath, 'para rol:', userRole);
  
  if (userRole === 'dueño') {
    router.navigate(['/inicio']);
  } else if (userRole === 'recepcionista') {
    router.navigate(['/registrar-corte']);
  } else if (userRole === 'barbero') {
    router.navigate(['/mis-cortes']);
  } else {
    router.navigate(['/login']);
  }
  
  return false; // ❌ No permite el acceso
};
