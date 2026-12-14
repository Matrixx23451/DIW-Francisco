import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RallyService } from '../../core/services/rally-service';
import { VehiculoCard } from '../../shared/components/vehiculo-card/vehiculo-card';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, VehiculoCard],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio implements OnInit {
  private rallyService = inject(RallyService);

  readonly destacados = this.rallyService.destacados;
  readonly cargando = this.rallyService.cargandoVehiculos;

  ngOnInit(): void {
    this.rallyService.cargarVehiculos();
  }
}
