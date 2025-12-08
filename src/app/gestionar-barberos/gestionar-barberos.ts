// Importamos las herramientas necesarias
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../auth';
import { Router } from '@angular/router';

// Interfaz para el barbero
interface Barber {
  id: number;
  fullName: string;
  phone?: string;
  isActive: boolean;
  createdAt: Date;
}

// @Component = Define el componente
@Component({
  selector: 'app-gestionar-barberos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestionar-barberos.html',
  styleUrl: './gestionar-barberos.css'
})
export class GestionarBarberosComponent implements OnInit {
  
  // Lista de barberos
  barberos: Barber[] = [];
  
  // Estados
  loading: boolean = true;
  showModal: boolean = false; // Mostrar/ocultar modal
  isEditMode: boolean = false; // Modo edición o creación
  
  // Barbero seleccionado para editar
  barberSelected: Barber | null = null;
  
  // Formulario
  formData = {
    fullName: '',
    phone: ''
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
    this.cargarBarberos();
  }

  // Método: Cargar todos los barberos
  cargarBarberos() {
    this.loading = true;
    this.http.get<Barber[]>('http://localhost:3000/barbers').subscribe({
      next: (data) => {
        this.barberos = data;
        this.loading = false;
        console.log('Barberos cargados:', data);
      },
      error: (error) => {
        console.error('Error al cargar barberos:', error);
        this.errorMessage = 'Error al cargar barberos';
        this.loading = false;
      }
    });
  }

  // Método: Abrir modal para crear
  abrirModal() {
    this.isEditMode = false;
    this.barberSelected = null;
    this.showModal = true;
    this.limpiarFormulario();
  }

  // Método: Abrir modal para editar
  abrirModalEditar(barber: Barber) {
    this.isEditMode = true;
    this.barberSelected = barber;
    this.formData = {
      fullName: barber.fullName,
      phone: barber.phone || ''
    };
    this.showModal = true;
    this.errorMessage = '';
  }

  // Método: Cerrar modal
  cerrarModal() {
    this.showModal = false;
    this.limpiarFormulario();
  }

  // Método: Guardar barbero (crear o actualizar)
  guardarBarbero() {
    // Validaciones básicas
    if (!this.formData.fullName.trim()) {
      this.errorMessage = 'El nombre completo es obligatorio';
      return;
    }

    if (this.formData.fullName.trim().length < 3) {
      this.errorMessage = 'El nombre debe tener al menos 3 caracteres';
      return;
    }

    if (this.isEditMode) {
      this.actualizarBarbero();
    } else {
      this.crearBarbero();
    }
  }

  // Método: Crear nuevo barbero
  crearBarbero() {
    const barberData = {
      fullName: this.formData.fullName.trim(),
      phone: this.formData.phone.trim() || undefined
    };

    console.log('Creando barbero:', barberData);

    this.http.post('http://localhost:3000/barbers', barberData).subscribe({
      next: (response) => {
        console.log('Barbero creado:', response);
        this.successMessage = '✅ Barbero creado exitosamente';
        this.cerrarModal();
        this.cargarBarberos();
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('Error al crear barbero:', error);
        this.errorMessage = error.error?.message || 'Error al crear barbero. Intenta de nuevo.';
        
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }
    });
  }

  // Método: Actualizar barbero
  actualizarBarbero() {
    if (!this.barberSelected) return;

    const barberData = {
      fullName: this.formData.fullName.trim(),
      phone: this.formData.phone.trim() || undefined
    };

    console.log('Actualizando barbero:', barberData);

    this.http.patch(
      `http://localhost:3000/barbers/${this.barberSelected.id}`,
      barberData
    ).subscribe({
      next: (response) => {
        console.log('Barbero actualizado:', response);
        this.successMessage = '✅ Barbero actualizado exitosamente';
        this.cerrarModal();
        this.cargarBarberos();
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('Error al actualizar barbero:', error);
        this.errorMessage = error.error?.message || 'Error al actualizar barbero.';
        
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }
    });
  }

  // Método: Cambiar estado del barbero (activar/desactivar)
  cambiarEstadoBarbero(barber: Barber) {
    const accion = barber.isActive ? 'desactivar' : 'activar';
    
    if (!confirm(`¿Estás seguro de ${accion} a ${barber.fullName}?`)) {
      return;
    }

    console.log(`${accion} barbero:`, barber.id);

    if (barber.isActive) {
      // Desactivar barbero
      this.http.delete(`http://localhost:3000/barbers/${barber.id}`).subscribe({
        next: () => {
          console.log('Barbero desactivado');
          this.successMessage = `✅ ${barber.fullName} ha sido desactivado`;
          this.cargarBarberos();
          
          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        },
        error: (error) => {
          console.error('Error al desactivar barbero:', error);
          this.errorMessage = 'Error al desactivar barbero';
          
          setTimeout(() => {
            this.errorMessage = '';
          }, 5000);
        }
      });
    } else {
      // Activar barbero
      this.http.patch(
        `http://localhost:3000/barbers/${barber.id}`,
        { isActive: true }
      ).subscribe({
        next: () => {
          console.log('Barbero activado');
          this.successMessage = `✅ ${barber.fullName} ha sido activado`;
          this.cargarBarberos();
          
          setTimeout(() => {
            this.successMessage = '';
          }, 3000);
        },
        error: (error) => {
          console.error('Error al activar barbero:', error);
          this.errorMessage = 'Error al activar barbero';
          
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
      fullName: '',
      phone: ''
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