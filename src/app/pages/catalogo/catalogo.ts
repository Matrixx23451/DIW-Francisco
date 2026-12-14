import { Component, computed, inject, OnInit, signal } from '@angular/core';

import { CategoriaVehiculo, Vehiculo } from '../../core/models/vehiculo.model';
import { RallyService } from '../../core/services/rally-service';
import { VehiculoCard } from '../../shared/components/vehiculo-card/vehiculo-card';

type FiltroCategoria = 'Todas' | CategoriaVehiculo;
type CriterioOrden = 'dorsal' | 'anio-asc' | 'anio-desc' | 'potencia-desc';

@Component({
  selector: 'app-catalogo',
  imports: [VehiculoCard],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo implements OnInit {
  private rallyService = inject(RallyService);

  readonly categorias: FiltroCategoria[] = [
    'Todas',
    'Pre-1960',
    'GT Clásicos',
    'Turismos Históricos',
    'Sport',
  ];

  // Signals de estado reactivo del filtro
  readonly busqueda = signal<string>('');
  readonly categoriaActiva = signal<FiltroCategoria>('Todas');
  readonly ordenActivo = signal<CriterioOrden>('dorsal');
  readonly vehiculoSeleccionado = signal<Vehiculo | null>(null);

  readonly cargando = this.rallyService.cargandoVehiculos;
  readonly error = this.rallyService.errorVehiculos;

  // Lista filtrada y ordenada reactivamente con computed()
  readonly vehiculosFiltrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const categoria = this.categoriaActiva();
    const orden = this.ordenActivo();

    const filtrados = this.rallyService.vehiculos().filter((v) => {
      const coincideCategoria =
        categoria === 'Todas' || v.categoria === categoria;
      const coincideTexto =
        texto.length === 0 ||
        v.marca.toLowerCase().includes(texto) ||
        v.modelo.toLowerCase().includes(texto) ||
        v.piloto.toLowerCase().includes(texto);

      return coincideCategoria && coincideTexto;
    });

    return [...filtrados].sort((a, b) => {
      if (orden === 'anio-asc') return a.anio - b.anio;
      if (orden === 'anio-desc') return b.anio - a.anio;
      if (orden === 'potencia-desc') return b.potenciaCv - a.potenciaCv;
      return Number(a.dorsal) - Number(b.dorsal);
    });
  });

  // Contador dinámico computado
  readonly totalResultados = computed(() => this.vehiculosFiltrados().length);

  ngOnInit(): void {
    this.rallyService.cargarVehiculos();
  }

  actualizarBusqueda(valor: string): void {
    this.busqueda.set(valor);
  }

  seleccionarCategoria(cat: FiltroCategoria): void {
    this.categoriaActiva.set(cat);
  }

  actualizarOrden(criterio: string): void {
    this.ordenActivo.set(criterio as CriterioOrden);
  }

  limpiarFiltros(): void {
    this.busqueda.set('');
    this.categoriaActiva.set('Todas');
    this.ordenActivo.set('dorsal');
  }

  abrirFicha(vehiculo: Vehiculo): void {
    this.vehiculoSeleccionado.set(vehiculo);
  }

  cerrarFicha(): void {
    this.vehiculoSeleccionado.set(null);
  }
}
