import { Component, input, output } from '@angular/core';
import { Vehiculo } from '../../../core/models/vehiculo.model';

@Component({
  selector: 'app-vehiculo-card',
  imports: [],
  templateUrl: './vehiculo-card.html',
  styleUrl: './vehiculo-card.scss',
})
export class VehiculoCard {
  readonly vehiculo = input.required<Vehiculo>();
  readonly mostrarAccion = input<boolean>(true);
  readonly verFicha = output<Vehiculo>();

  abrirFicha(): void {
    this.verFicha.emit(this.vehiculo());
  }
}
