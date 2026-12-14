import { Component, inject, OnInit } from '@angular/core';

import { RallyService } from '../../core/services/rally-service';

@Component({
  selector: 'app-itinerario',
  imports: [],
  templateUrl: './itinerario.html',
  styleUrl: './itinerario.scss',
})
export class Itinerario implements OnInit {
  private rallyService = inject(RallyService);

  readonly itinerario = this.rallyService.itinerario;
  readonly cargando = this.rallyService.cargandoItinerario;

  ngOnInit(): void {
    this.rallyService.cargarItinerario();
  }
}
