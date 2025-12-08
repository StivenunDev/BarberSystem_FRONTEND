// Importamos las herramientas necesarias
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../auth';
import { Router } from '@angular/router';

// Interfaz para el servicio
interface Service {
  id: number;
  name: string;
  price: number;
  description?: string;
  isActive: boolean;
  createdAt: Date;
}

// @Component = Define el componente
@Component({
  selector: 'app-gestionar-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestionar-servicios.html',
  styleUrl: './gestionar-servicios.css'
})
export class GestionarServiciosComponent implements OnInit {
  
  // Lista de servicios
  servicios: Service[] = [];
  
  // Estados
  loading: boolean = true;
  showModal: boolean = false; // Mostrar/ocultar modal
  isEditMode: boolean = false; // Modo edición o creación
  
  // Servicio seleccionado para editar
  serviceSelected: Service | null = null;
  
  // Formulario
  formData = {
    name: '',
    price: 0,
    description: ''
  };
  
  // Mensajes
  successMessage: string = '';
  errorMessage: string = '';

  // Constructor: Inyectamos servicios
  constructor(
    private http: HttpClient,
    public authService: AuthService,
    private router: Router
  ) {}

  // ngOnInit: Se ejecuta al cargar el componente
  ngOnInit() {
    this.cargarServicios();
  }

  // Método: Cargar todos los servicios
  cargarServicios() {
    this.loading = true;
    this.http.get<Service[]>('http://localhost:3000/services').subscribe({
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

  // Método: Abrir modal para crear
  abrirModal() {
    this.isEditMode = false;
    this.serviceSelected = null;
    this.showModal = true;
    this.limpiarFormulario();
  }

  // Método: Abrir modal para editar
  abrirModalEditar(service: Service) {
    this.isEditMode = true;
    this.serviceSelected = service;
    this.formData = {
      name: service.name,
      price: service.price,
      description: service.description || ''
    };
    this.showModal = true;
    this.errorMessage = '';
  }

  // Método: Cerrar modal
  cerrarModal() {
    this.showModal = false;
    this.limpiarFormulario();
  }

  // Método: Guardar servicio (crear o actualizar)
  guardarServicio() {
    // Validaciones básicas
    if (!this.formData.name.trim()) {
      this.errorMessage = 'El nombre del servicio es obligatorio';
      return;
    }

    if (this.formData.name.trim().length < 3) {
      this.errorMessage = 'El nombre debe tener al menos 3 caracteres';
      return;
    }

    if (this.formData.price < 0) {
      this.errorMessage = 'El precio no puede ser negativo';
      return;
    }

    if (!this.formData.price || this.formData.price === 0) {
      this.errorMessage = 'El precio es obligatorio';
      return;
    }

    if (this.isEditMode) {
      this.actualizarServicio();
    } else {
      this.crearServicio();
    }
  }

  // Método: Crear nuevo servicio
  crearServicio() {
    const serviceData = {
      name: this.formData.name.trim(),
      price: Number(this.formData.price),
      description: this.formData.description.trim() || undefined
    };

    console.log('Creando servicio:', serviceData);

    this.http.post('http://localhost:3000/services', serviceData).subscribe({
      next: (response) => {
        console.log('Servicio creado:', response);
        this.successMessage = '✅ Servicio creado exitosamente';
        this.cerrarModal();
        this.cargarServicios();
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('Error al crear servicio:', error);
        this.errorMessage = error.error?.message || 'Error al crear servicio. Intenta de nuevo.';
        
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }
    });
  }

  // Método: Actualizar servicio
  actualizarServicio() {
    if (!this.serviceSelected) return;

    const serviceData = {
      name: this.formData.name.trim(),
      price: Number(this.formData.price),
      description: this.formData.description.trim() || undefined
    };

    console.log('Actualizando servicio:', serviceData);

    this.http.patch(
      `http://localhost:3000/services/${this.serviceSelected.id}`,
      serviceData
    ).subscribe({
      next: (response) => {
        console.log('Servicio actualizado:', response);
        this.successMessage = '✅ Servicio actualizado exitosamente';
        this.cerrarModal();
        this.cargarServicios();
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('Error al actualizar servicio:', error);
        this.errorMessage = error.error?.message || 'Error al actualizar servicio.';
        
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }
    });
  }

  // Método: Cambiar estado del servicio (activar/desactivar)
  cambiarEstadoServicio(service: Service) {
    const accion = service.isActive ? 'desactivar' : 'activar';
    
    if (!confirm(`¿Estás seguro de ${accion} el servicio "${service.name}"?`)) {
      return;
    }

    console.log(`${accion} servicio:`, service.id);

    if (service.isActive) {
      // Desactivar servicio
      this.http.delete(`http://localhost:3000/services/${service.id}`).subscribe({
        next: () => {
          console.log('Servicio desactivado');
          this.successMessage = `✅ ${service.name} ha sido desactivado`;
          this.cargarServicios();
          
          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        },
        error: (error) => {
          console.error('Error al desactivar servicio:', error);
          this.errorMessage = 'Error al desactivar servicio';
          
          setTimeout(() => {
            this.errorMessage = '';
          }, 5000);
        }
      });
    } else {
      // Activar servicio
      this.http.patch(
        `http://localhost:3000/services/${service.id}`,
        { isActive: true }
      ).subscribe({
        next: () => {
          console.log('Servicio activado');
          this.successMessage = `✅ ${service.name} ha sido activado`;
          this.cargarServicios();
          
          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        },
        error: (error) => {
          console.error('Error al activar servicio:', error);
          this.errorMessage = 'Error al activar servicio';
          
          setTimeout(() => {
            this.errorMessage = '';
          }, 5000);
        }
      });
    }
  }

  // Método: Limpiar formulario
  limpiarFormulario() {
    this.formData = {
      name: '',
      price: 0,
      description: ''
    };
    this.errorMessage = '';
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