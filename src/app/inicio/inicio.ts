// Importamos las herramientas de Angular
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { SidebarComponent } from '../shared/sidebar/sidebar';
import { Router } from '@angular/router';

// @Component = Define un componente de Angular
@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, SidebarComponent], // CommonModule permite usar *ngFor, *ngIf, etc.
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class InicioComponent implements OnInit {
  
  // Variables para almacenar los datos del reporte
  totalCortes: number = 0;
  totalVentas: string = '0.00';
  tuGanancia: string = '0.00';
  
  // Variable para saber si está cargando
  loading: boolean = true;

  // Constructor: Inyectamos HttpClient para hacer peticiones HTTP
  constructor(
  private http: HttpClient,
  private router: Router
) {}
  // ngOnInit: Se ejecuta cuando el componente se carga
  ngOnInit() {
    this.cargarReporteDelDia();
  }

  // Método: Cargar el reporte del día desde el backend
  cargarReporteDelDia() {
    // Hacemos una petición GET a nuestro backend
    this.http.get<any>('http://localhost:3000/reports/daily').subscribe({
      // Si la petición es exitosa
      next: (data) => {
        console.log('Reporte recibido:', data); // Para ver en consola
        this.totalCortes = data.summary.totalCuts;
        this.totalVentas = data.summary.totalSales;
        this.tuGanancia = data.summary.ownerTotalShare;
        this.loading = false; // Ya terminó de cargar
      },
      // Si hay un error
      error: (error) => {
        console.error('Error al cargar reporte:', error);
        this.loading = false;
      }
    });
  }
  // Método: Navegar a una ruta
  navigateTo(route: string) {
  this.router.navigate([route]);
  }
}