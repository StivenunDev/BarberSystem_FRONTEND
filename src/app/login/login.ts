// Importamos las herramientas necesarias de Angular
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

// @Component = Define un componente de Angular
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  
  // Variables para almacenar lo que el usuario escribe
  username: string = '';
  password: string = '';
  
  // Variable para mostrar/ocultar contraseña
  showPassword: boolean = false;
  
  // Variable para mostrar mensajes de error
  errorMessage: string = '';
  
  // Variable para saber si está procesando el login
  loading: boolean = false;

  // Constructor: Inyectamos Router y HttpClient
  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  // Método: Alternar visibilidad de contraseña (el ojito)
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  // Método: Iniciar sesión (AHORA CON VALIDACIÓN REAL)
  login() {
    // Limpiamos mensajes de error previos
    this.errorMessage = '';

    // Validación básica: que no estén vacíos
    if (!this.username || !this.password) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    // Preparamos los datos para enviar al backend
    const loginData = {
      username: this.username,
      password: this.password
    };

    console.log('Intentando login con:', this.username);
    this.loading = true; // Mostramos que está cargando

    // Enviamos la petición al backend
    this.http.post<any>('http://localhost:3000/auth/login', loginData).subscribe({
      // Si el login es exitoso
      next: (response) => {
        console.log('Login exitoso:', response);
        
        // Guardamos el token y la información del usuario en localStorage
        localStorage.setItem('access_token', response.access_token);
        localStorage.setItem('currentUser', JSON.stringify(response.user));
        
        this.loading = false;
        
        // Redirigimos según el rol del usuario
const userRole = response.user.role;

if (userRole === 'dueño') {
  this.router.navigate(['/inicio']); // Dueño va al Panel Principal
} else if (userRole === 'recepcionista') {
  this.router.navigate(['/registrar-corte']); // Recepcionista va a Registrar Corte
} else if (userRole === 'barbero') {
  this.router.navigate(['/mis-cortes']); // Barbero va a sus cortes
} else {
  this.router.navigate(['/login']); // Por si acaso
}
      },
      
      // Si hay un error (usuario o contraseña incorrectos)
      error: (error) => {
        console.error('Error en login:', error);
        this.loading = false;
        
        // Mostramos mensaje de error
        if (error.status === 401) {
          this.errorMessage = 'Usuario o contraseña incorrectos';
        } else {
          this.errorMessage = 'Error al conectar con el servidor. Intenta de nuevo.';
        }
      }
    });
  }
}