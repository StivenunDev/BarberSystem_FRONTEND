// Importamos las herramientas necesarias
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';  
import { AuthService } from '../auth';
import { Router } from '@angular/router';
import { SidebarComponent } from '../shared/sidebar/sidebar';

// Interfaz para Barbero
interface Barber {
  id: number;
  fullName: string;
  isActive: boolean;
}

// Interfaz para Servicio
interface Service {
  id: number;
  name: string;
  price: number;
  isActive: boolean;
}

// @Component = Define el componente
@Component({
  selector: 'app-registrar-corte',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './registrar-corte.html',
  styleUrl: './registrar-corte.css'
})
export class RegistrarCorteComponent implements OnInit {
  
  // Variables para el formulario
  barberId: number = 0;
  serviceId: number = 0;
  price: number = 0;
  paymentMethod: string = '';

  // Listas que vienen del backend
  barberos: Barber[] = [];
  servicios: Service[] = [];

  // Estados
  loading: boolean = true;
  saving: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';

  // Métodos de pago disponibles
  metodosPago = [
    { value: 'efectivo', label: 'Efectivo' },
    { value: 'yape', label: 'Yape' },
    { value: 'plin', label: 'Plin' },
    { value: 'tarjeta', label: 'Tarjeta' },
    { value: 'transferencia', label: 'Transferencia' }
  ];

  // Constructor: Inyectamos HttpClient
  constructor(
  private http: HttpClient,
  private authService: AuthService,
  private router: Router
) {}

  // ngOnInit: Se ejecuta al cargar el componente
  ngOnInit() {
    this.cargarBarberos();
    this.cargarServicios();
  }

  // Método: Cargar barberos activos del backend
  cargarBarberos() {
    this.http.get<Barber[]>('http://localhost:3000/barbers/active').subscribe({
      next: (data) => {
        this.barberos = data;
        console.log('Barberos cargados:', data);
      },
      error: (error) => {
        console.error('Error al cargar barberos:', error);
        this.errorMessage = 'Error al cargar barberos';
      }
    });
  }

  // Método: Cargar servicios activos del backend
  cargarServicios() {
    this.http.get<Service[]>('http://localhost:3000/services/active').subscribe({
      next: (data) => {
        this.servicios = data;
        this.loading = false;
        console.log('Servicios cargados:', data);
      },
      error: (error) => {
        console.error('Error al cargar servicios:', error);
        this.errorMessage = 'Error al cargar servicios';
        this.loading = false;
      }
    });
  }

  // Método: Cuando cambia el servicio seleccionado, actualiza el precio
  onServiceChange() {
    const servicio = this.servicios.find(s => s.id === Number(this.serviceId));
    if (servicio) {
      this.price = servicio.price;
    }
  }

  // Método: Guardar el corte
  guardarCorte() {
    // Limpiar mensajes
    this.successMessage = '';
    this.errorMessage = '';

    // Validaciones
    if (!this.barberId || !this.serviceId || !this.paymentMethod) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    if (this.price <= 0) {
      this.errorMessage = 'El precio debe ser mayor a 0';
      return;
    }

    // Preparar datos
    const corteData = {
      barberId: Number(this.barberId),
      serviceId: Number(this.serviceId),
      price: this.price,
      paymentMethod: this.paymentMethod
    };

    console.log('Guardando corte:', corteData);
    this.saving = true;

    // Enviar al backend
    this.http.post('http://localhost:3000/cuts', corteData).subscribe({
      next: (response) => {
        console.log('Corte guardado:', response);
        this.successMessage = '✅ Corte registrado exitosamente';
        this.saving = false;
        
        // Limpiar formulario después de 2 segundos
        setTimeout(() => {
          this.limpiarFormulario();
        }, 2000);
      },
      error: (error) => {
        console.error('Error al guardar corte:', error);
        this.errorMessage = 'Error al guardar el corte. Intenta de nuevo.';
        this.saving = false;
      }
    });
  }

  // Método: Limpiar el formulario
  limpiarFormulario() {
    this.barberId = 0;
    this.serviceId = 0;
    this.price = 0;
    this.paymentMethod = '';
    this.successMessage = '';
    this.errorMessage = '';
  }

  // Método: Cancelar (volver atrás)
  cancelar() {
    this.limpiarFormulario();
    // Aquí después agregaremos navegación
  }
}