// Importamos las herramientas necesarias
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../auth';
import { SidebarComponent } from '../shared/sidebar/sidebar';

// Interfaz para Corte
interface Cut {
  id: number;
  barberId: number;
  serviceId: number;
  price: number;
  paymentMethod: string;
  createdAt: Date;
  barber: {
    id: number;
    fullName: string;
  };
  service: {
    id: number;
    name: string;
    price: number;
  };
}

// @Component = Define el componente
@Component({
  selector: 'app-ver-cortes',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './ver-cortes.html',
  styleUrl: './ver-cortes.css'
})
export class VerCortesComponent implements OnInit {
  
  // Lista de cortes del día
  cortes: Cut[] = [];
  
  // Filtros
  filtroMetodoPago: string = 'todos';
  
  // Estados
  loading: boolean = true;
  successMessage: string = '';
  errorMessage: string = '';
  
  // Totales
  totalCortes: number = 0;
  totalVentas: number = 0;

  // Constructor: Inyectamos servicios
  constructor(
    private http: HttpClient,
    public authService: AuthService,
    private router: Router
  ) {}

  // ngOnInit: Se ejecuta al cargar el componente
  ngOnInit() {
    this.cargarCortesDelDia();
  }

  // Método: Cargar cortes del día
  cargarCortesDelDia() {
    this.loading = true;
    this.http.get<Cut[]>('http://localhost:3000/cuts/today').subscribe({
      next: (data) => {
        this.cortes = data;
        this.calcularTotales();
        this.loading = false;
        console.log('Cortes del día cargados:', data);
      },
      error: (error) => {
        console.error('Error al cargar cortes:', error);
        this.errorMessage = 'Error al cargar los cortes';
        this.loading = false;
      }
    });
  }

  // Método: Calcular totales
  calcularTotales() {
    this.totalCortes = this.cortesFiltrados().length;
    this.totalVentas = this.cortesFiltrados().reduce((sum, corte) => sum + Number(corte.price), 0);
  }

  // Método: Filtrar cortes por método de pago
  cortesFiltrados(): Cut[] {
    if (this.filtroMetodoPago === 'todos') {
      return this.cortes;
    }
    return this.cortes.filter(corte => corte.paymentMethod === this.filtroMetodoPago);
  }

  // Método: Cuando cambia el filtro
  onFiltroChange() {
    this.calcularTotales();
  }

  // Método: Eliminar corte
  eliminarCorte(id: number) {
    if (!confirm('¿Estás seguro de eliminar este corte?')) {
      return;
    }

    this.http.delete(`http://localhost:3000/cuts/${id}`).subscribe({
      next: () => {
        this.successMessage = '✅ Corte eliminado exitosamente';
        this.cargarCortesDelDia(); // Recargar lista
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('Error al eliminar corte:', error);
        this.errorMessage = 'Error al eliminar el corte';
        
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }
    });
  }

  // Método: Formatear hora
  formatHora(fecha: Date): string {
    const date = new Date(fecha);
    return date.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  }

  // Método: Obtener color del método de pago
  getPaymentColor(method: string): string {
    const colors: { [key: string]: string } = {
      'efectivo': '#48bb78',
      'yape': '#9f7aea',
      'plin': '#4299e1',
      'tarjeta': '#ed8936',
      'transferencia': '#f56565'
    };
    return colors[method] || '#666';
  }
}