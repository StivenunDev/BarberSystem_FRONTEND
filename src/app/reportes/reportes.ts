// Importamos las herramientas necesarias
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../auth';
import { SidebarComponent } from '../shared/sidebar/sidebar';

// Interfaz para el reporte
interface Report {
  title: string;
  period: {
    from: string;
    to: string;
  };
  summary: {
    totalCuts: number;
    totalSales: string;
    ownerTotalShare: string;
  };
  paymentMethods: {
    efectivo: string;
    yape: string;
    plin: string;
    tarjeta: string;
    transferencia: string;
  };
  barberEarnings: {
    barber: string;
    totalCuts: number;
    totalEarned: string;
    barberShare: string;
    ownerShare: string;
  }[];
}

// @Component = Define el componente
@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, SidebarComponent],
  templateUrl: './reportes.html',
  styleUrl: './reportes.css'
})
export class ReportesComponent implements OnInit {
  
  // Datos del reporte
  reporte: Report | null = null;
  
  // Tipo de reporte seleccionado
  tipoReporte: 'daily' | 'weekly' | 'monthly' = 'daily';
  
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
    this.cargarReporte();
  }

  // Método: Cargar reporte según el tipo seleccionado
  cargarReporte() {
    this.loading = true;
    this.errorMessage = '';
    
    const url = `http://localhost:3000/reports/${this.tipoReporte}`;
    
    this.http.get<Report>(url).subscribe({
      next: (data) => {
        this.reporte = data;
        this.loading = false;
        console.log('Reporte cargado:', data);
      },
      error: (error) => {
        console.error('Error al cargar reporte:', error);
        this.errorMessage = 'Error al cargar el reporte';
        this.loading = false;
      }
    });
  }

  // Método: Cambiar tipo de reporte
  cambiarTipoReporte(tipo: 'daily' | 'weekly' | 'monthly') {
    this.tipoReporte = tipo;
    this.cargarReporte();
  }

  // Método: Obtener nombre del tipo de reporte
  getNombreTipoReporte(): string {
    const nombres = {
      'daily': 'Reporte del Día',
      'weekly': 'Reporte de la Semana',
      'monthly': 'Reporte del Mes'
    };
    return nombres[this.tipoReporte];
  }
}