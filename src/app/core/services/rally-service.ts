import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';

import { ItinerarioEvento } from '../models/itinerario.model';
import { InscripcionConfirmada, Vehiculo } from '../models/vehiculo.model';

@Injectable({ providedIn: 'root' })
export class RallyService {
  private http = inject(HttpClient);

  // Signals privados modificables solo desde el servicio
  private readonly _vehiculos = signal<Vehiculo[]>([]);
  private readonly _cargandoVehiculos = signal<boolean>(false);
  private readonly _errorVehiculos = signal<string | null>(null);

  private readonly _itinerario = signal<ItinerarioEvento | null>(null);
  private readonly _cargandoItinerario = signal<boolean>(false);

  private readonly _inscripciones = signal<InscripcionConfirmada[]>([]);

  // Versiones de solo lectura expuestas a los componentes
  readonly vehiculos = this._vehiculos.asReadonly();
  readonly cargandoVehiculos = this._cargandoVehiculos.asReadonly();
  readonly errorVehiculos = this._errorVehiculos.asReadonly();
  readonly itinerario = this._itinerario.asReadonly();
  readonly cargandoItinerario = this._cargandoItinerario.asReadonly();
  readonly inscripciones = this._inscripciones.asReadonly();

  // Signal computado para los vehículos destacados de la portada
  readonly destacados = computed(() =>
    this._vehiculos().filter((v) => v.destacado),
  );

  cargarVehiculos(): void {
    if (this._vehiculos().length > 0 || this._cargandoVehiculos()) {
      return;
    }

    this._cargandoVehiculos.set(true);
    this._errorVehiculos.set(null);

    this.http.get<Vehiculo[]>('data/vehiculos.json').subscribe({
      next: (datos) => {
        this._vehiculos.set(datos);
        this._cargandoVehiculos.set(false);
      },
      error: () => {
        this._errorVehiculos.set(
          'No se pudo cargar el catálogo oficial de vehículos.',
        );
        this._cargandoVehiculos.set(false);
      },
    });
  }

  cargarItinerario(): void {
    if (this._itinerario() || this._cargandoItinerario()) {
      return;
    }

    this._cargandoItinerario.set(true);

    this.http.get<ItinerarioEvento>('data/itinerario.json').subscribe({
      next: (datos) => {
        this._itinerario.set(datos);
        this._cargandoItinerario.set(false);
      },
      error: () => {
        this._cargandoItinerario.set(false);
      },
    });
  }

  registrarInscripcion(
    datos: Omit<InscripcionConfirmada, 'dorsalAsignado' | 'fechaRegistro'>,
  ): InscripcionConfirmada {
    const siguienteNumero = 31 + this._inscripciones().length;
    const confirmada: InscripcionConfirmada = {
      ...datos,
      dorsalAsignado: String(siguienteNumero).padStart(2, '0'),
      fechaRegistro: new Date().toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    this._inscripciones.update((lista) => [confirmada, ...lista]);
    return confirmada;
  }
}
