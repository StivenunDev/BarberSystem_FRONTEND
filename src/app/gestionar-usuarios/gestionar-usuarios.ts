// Importamos las herramientas necesarias
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../auth';
import { Router } from '@angular/router';
import { SidebarComponent } from '../shared/sidebar/sidebar';

// Interfaz para Usuario
interface User {
  id: number;
  username: string;
  fullName: string;
  role: string;
  createdAt: Date;
}

// @Component = Define el componente
@Component({
  selector: 'app-gestionar-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './gestionar-usuarios.html',
  styleUrl: './gestionar-usuarios.css'
})
export class GestionarUsuariosComponent implements OnInit {
  
  // Lista de usuarios
  usuarios: User[] = [];
  
  // Estados
  loading: boolean = true;
  showModal: boolean = false; // Mostrar/ocultar modal de crear usuario
  
  // Formulario de nuevo usuario
  newUser = {
    username: '',
    password: '',
    fullName: '',
    role: 'recepcionista' // Por defecto recepcionista
  };
  
  // Mensajes
  successMessage: string = '';
  errorMessage: string = '';
  
  // Roles disponibles
  roles = [
    { value: 'dueño', label: 'Dueño' },
    { value: 'recepcionista', label: 'Recepcionista' },
    { value: 'barbero', label: 'Barbero' }
  ];

  // Constructor: Inyectamos HttpClient
  constructor(
  private http: HttpClient,
  private authService: AuthService,
  private router: Router
) {}

  // ngOnInit: Se ejecuta al cargar el componente
  ngOnInit() {
    this.cargarUsuarios();
  }

  // Método: Cargar usuarios del backend
  cargarUsuarios() {
    this.loading = true;
    this.http.get<User[]>('http://localhost:3000/users').subscribe({
      next: (data) => {
        this.usuarios = data;
        this.loading = false;
        console.log('Usuarios cargados:', data);
      },
      error: (error) => {
        console.error('Error al cargar usuarios:', error);
        this.errorMessage = 'Error al cargar usuarios';
        this.loading = false;
      }
    });
  }

  // Método: Abrir modal para crear usuario
  abrirModal() {
    this.showModal = true;
    this.limpiarFormulario();
  }

  // Método: Cerrar modal
  cerrarModal() {
    this.showModal = false;
    this.limpiarFormulario();
  }

  // Método: Crear nuevo usuario
  crearUsuario() {
    // Validaciones básicas
    if (!this.newUser.username || !this.newUser.password || !this.newUser.fullName) {
      this.errorMessage = 'Completa todos los campos';
      return;
    }

    if (this.newUser.password.length < 6) {
      this.errorMessage = 'La contraseña debe tener al menos 6 caracteres';
      return;
    }

    console.log('Creando usuario:', this.newUser);

    // Enviar al backend
    this.http.post('http://localhost:3000/users', this.newUser).subscribe({
      next: (response) => {
        console.log('Usuario creado:', response);
        this.successMessage = '✅ Usuario creado exitosamente';
        this.cerrarModal();
        this.cargarUsuarios(); // Recargar la lista
        
        // Limpiar mensaje después de 3 segundos
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('Error al crear usuario:', error);
        
        // Mensajes de error específicos
        if (error.status === 409) {
          this.errorMessage = 'El nombre de usuario ya existe';
        } else {
          this.errorMessage = 'Error al crear usuario. Intenta de nuevo.';
        }
        
        // Limpiar mensaje después de 5 segundos
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }
    });
  }

  // Método: Eliminar usuario
  eliminarUsuario(id: number, username: string) {
    // Confirmación
    if (!confirm(`¿Estás seguro de eliminar al usuario "${username}"?`)) {
      return;
    }

    console.log('Eliminando usuario:', id);

    this.http.delete(`http://localhost:3000/users/${id}`).subscribe({
      next: () => {
        console.log('Usuario eliminado');
        this.successMessage = '✅ Usuario eliminado exitosamente';
        this.cargarUsuarios(); // Recargar la lista
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('Error al eliminar usuario:', error);
        this.errorMessage = 'Error al eliminar usuario';
        
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }
    });
  }

  // Método: Limpiar formulario
  limpiarFormulario() {
    this.newUser = {
      username: '',
      password: '',
      fullName: '',
      role: 'recepcionista'
    };
    this.errorMessage = '';
  }

  // Método: Obtener color según rol
  getRoleColor(role: string): string {
    switch(role) {
      case 'dueño': return '#FFD700'; // Dorado
      case 'recepcionista': return '#4299e1'; // Azul
      case 'barbero': return '#48bb78'; // Verde
      default: return '#666';
    }
  }
}