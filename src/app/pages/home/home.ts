import { Component } from '@angular/core';
import { Carousel } from '../../components/carousel/carousel';
import { Concierto, Conciertos } from '../../services/conciertos';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [Carousel, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  conciertos: Concierto[] = [];
  conciertosFiltrados: Concierto[] = [];
  
  // Filtros
  busquedaNombre: string = '';
  ciudadSeleccionada: string = '';
  generoSeleccionado: string = '';
  
  // Listas para los dropdowns
  ciudades: string[] = [];
  generos: string[] = [];
  
  // Control de dropdowns
  mostrarCiudades: boolean = false;
  mostrarGeneros: boolean = false;

  constructor(private conciertoService: Conciertos) {
    this.conciertos = this.conciertoService.getConcerts();
    this.conciertosFiltrados = [...this.conciertos];
    this.extraerCiudades();
    this.generos = this.conciertoService.getGeneros();
  }

  extraerCiudades() {
    const ciudadesUnicas = new Set(this.conciertos.map(c => c.ubicacion));
    this.ciudades = Array.from(ciudadesUnicas).sort();
  }

  toggleCiudades() {
    this.mostrarCiudades = !this.mostrarCiudades;
    this.mostrarGeneros = false;
    
    if (this.mostrarCiudades) {
      setTimeout(() => this.ajustarDireccionDropdown('ciudades'), 0);
    }
  }

  toggleGeneros() {
    this.mostrarGeneros = !this.mostrarGeneros;
    this.mostrarCiudades = false;
    
    if (this.mostrarGeneros) {
      setTimeout(() => this.ajustarDireccionDropdown('generos'), 0);
    }
  }

  ajustarDireccionDropdown(tipo: string) {
    // Seleccionar el dropdown correcto basado en el tipo
    const selector = tipo === 'ciudades' 
      ? '.selector-dropdown:nth-of-type(1) .dropdown-menu' 
      : '.selector-dropdown:nth-of-type(2) .dropdown-menu';
    
    const dropdown = document.querySelector(selector) as HTMLElement;
    
    if (!dropdown) return;

    const rect = dropdown.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const spaceBelow = windowHeight - rect.bottom;
    const spaceAbove = rect.top;
    
    // Si no hay suficiente espacio abajo (menos de 50px), abrir hacia arriba
    if (spaceBelow < 50 && spaceAbove > spaceBelow) {
      dropdown.classList.add('dropdown-up');
    } else {
      dropdown.classList.remove('dropdown-up');
    }
  }

  seleccionarCiudad(ciudad: string) {
    this.ciudadSeleccionada = ciudad;
    this.mostrarCiudades = false;
    this.aplicarFiltros();
  }

  seleccionarGenero(genero: string) {
    this.generoSeleccionado = genero;
    this.mostrarGeneros = false;
    this.aplicarFiltros();
  }

  buscar() {
    this.aplicarFiltros();
  }

  aplicarFiltros() {
    this.conciertosFiltrados = this.conciertos.filter(concierto => {
      const cumpleNombre = !this.busquedaNombre || 
        concierto.nombre.toLowerCase().includes(this.busquedaNombre.toLowerCase());
      
      const cumpleCiudad = !this.ciudadSeleccionada || 
        concierto.ubicacion === this.ciudadSeleccionada;
      
      const cumpleGenero = !this.generoSeleccionado || 
        concierto.genero === this.generoSeleccionado;
      
      return cumpleNombre && cumpleCiudad && cumpleGenero;
    });
  }

  limpiarFiltros() {
    this.busquedaNombre = '';
    this.ciudadSeleccionada = '';
    this.generoSeleccionado = '';
    this.conciertosFiltrados = [...this.conciertos];
  }
}

