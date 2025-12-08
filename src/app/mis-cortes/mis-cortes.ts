// Importamos las herramientas necesarias
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../auth';
import { Router } from '@angular/router';

// Interfaz para los cortes
interface Haircut {
  id: number;
  barber: {
    fullName: string;
  };
  service: {
    name: string;
  };
  price: number;
  paymentMethod: string;
  createdAt: Date;
}

// @Component = Define el componente
@Component({
  selector: 'app-mis-cortes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mis-cortes.html',
  styleUrl: './mis-cortes.css'
})
export class MisCortesComponent implements OnInit {
  
  // Lista de cortes del barbero
  misCortes: Haircut[] = [];
  
  // Estadísticas
  totalCortes: number = 0;
  totalGenerado: number = 0;
  miGanancia: number = 0;
  
  // Estados
  loading: boolean = true;
  errorMessage: string = '';

  // Constructor: Inyectamos servicios
  constructor(
    private http: HttpClient,
    public authService: AuthService,
    private router: Router
  ) {}

  // ngOnInit: Se ejecuta al cargar el componente
  ngOnInit() {
    this.cargarMisCortes();
  }

  // Método: Cargar los cortes del barbero actual
  cargarMisCortes() {
    this.loading = true;
    const userName = this.authService.getUserName();
    
    // Obtenemos todos los cortes y filtramos por el barbero actual
    this.http.get<Haircut[]>('http://localhost:3000/cuts').subscribe({
      next: (data) => {
        // Filtramos solo los cortes de este barbero
        // Filtramos solo los cortes de este barbero
        this.misCortes = data.filter(corte => corte.barber.fullName === userName);
        
        // Calculamos estadísticas
        this.totalCortes = this.misCortes.length;
        this.totalGenerado = this.misCortes.reduce((sum, corte) => sum + corte.price, 0);
        this.miGanancia = this.totalGenerado * 0.5; // 50% para el barbero
        
        this.loading = false;
        console.log('Mis cortes cargados:', this.misCortes);
      },
      error: (error) => {
        console.error('Error al cargar cortes:', error);
        this.errorMessage = 'Error al cargar tus cortes';
        this.loading = false;
      }
    });
  }

  // Método: Cerrar sesión
  logout() {
    this.authService.logout();
  }

  // Método: Navegar a una ruta
  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}