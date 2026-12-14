import { Routes } from '@angular/router';

import { Inicio } from './pages/inicio/inicio';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Inicio · I Rally Classic Motor',
    component: Inicio,
  },
  {
    path: 'catalogo',
    title: 'Catálogo · I Rally Classic Motor',
    loadComponent: () =>
      import('./pages/catalogo/catalogo').then((m) => m.Catalogo),
  },
  {
    path: 'itinerario',
    title: 'Itinerario · I Rally Classic Motor',
    loadComponent: () =>
      import('./pages/itinerario/itinerario').then((m) => m.Itinerario),
  },
  {
    path: 'inscripcion',
    title: 'Inscripción · I Rally Classic Motor',
    loadComponent: () =>
      import('./pages/inscripcion/inscripcion').then((m) => m.Inscripcion),
  },
  {
    path: 'guia-estilo',
    title: 'Guía de Estilo · I Rally Classic Motor',
    loadComponent: () =>
      import('./pages/guia-estilo/guia-estilo').then((m) => m.GuiaEstilo),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
