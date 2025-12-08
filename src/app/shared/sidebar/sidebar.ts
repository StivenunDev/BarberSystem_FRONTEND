// Importamos las herramientas necesarias
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../auth';

// Interfaz para las opciones del menú
interface MenuItem {
  icon: string;
  label: string;
  route: string;
  roles: string[]; // Qué roles pueden ver esta opción
}

// @Component = Define el componente
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent implements OnInit {
  
  // Información del usuario actual
  currentUser: any = null;
  
  // Opciones del menú
  menuItems: MenuItem[] = [
    {
      icon: '🏠',
      label: 'Panel Principal',
      route: '/inicio',
      roles: ['dueño'] // Solo el dueño ve el panel principal
    },
    {
      icon: '✂️',
      label: 'Registrar Corte',
      route: '/registrar-corte',
      roles: ['dueño', 'recepcionista'] // Dueño y recepcionista
    },
    {
      icon: '📋',
      label: 'Ver Cortes',
      route: '/ver-cortes',
      roles: ['dueño', 'recepcionista'] // Dueño y recepcionista
    },
    {
      icon: '📊',
      label: 'Reportes',
      route: '/reportes',
      roles: ['dueño'] // Solo el dueño
    },
    {
      icon: '👥',
      label: 'Barberos',
      route: '/gestionar-barberos',
      roles: ['dueño'] // Solo el dueño
    },
    {
      icon: '💈',
      label: 'Servicios',
      route: '/gestionar-servicios',
      roles: ['dueño'] // Solo el dueño
    },
    {
      icon: '⚙️',
      label: 'Usuarios',
      route: '/gestionar-usuarios',
      roles: ['dueño'] // Solo el dueño
    },
    {
      icon: '✂️',
      label: 'Mis Cortes',
      route: '/mis-cortes',
      roles: ['barbero'] // Solo barberos
    }
  ];
  
  // Menú filtrado según el rol del usuario
  visibleMenuItems: MenuItem[] = [];

  // Constructor: Inyectamos AuthService y Router
  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  // ngOnInit: Se ejecuta al cargar el componente
  ngOnInit() {
    // Obtenemos el usuario actual
    this.currentUser = this.authService.getCurrentUser();
    
    // Filtramos el menú según el rol
    this.filterMenuByRole();
  }

  // Método: Filtrar opciones del menú según el rol
  filterMenuByRole() {
    const userRole = this.authService.getUserRole();
    
    if (!userRole) {
      this.visibleMenuItems = [];
      return;
    }

    // Solo mostramos las opciones que el rol puede ver
    this.visibleMenuItems = this.menuItems.filter(item => 
      item.roles.includes(userRole)
    );
  }

  // Método: Verificar si una ruta está activa
  isActive(route: string): boolean {
    return this.router.url === route;
  }

  // Método: Cerrar sesión
  logout() {
    this.authService.logout();
  }
}