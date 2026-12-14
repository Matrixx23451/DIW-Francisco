import { Component } from '@angular/core';

interface ColorToken {
  nombre: string;
  variable: string;
  hex: string;
  uso: string;
}

@Component({
  selector: 'app-guia-estilo',
  imports: [],
  templateUrl: './guia-estilo.html',
  styleUrl: './guia-estilo.scss',
})
export class GuiaEstilo {
  readonly colores: ColorToken[] = [
    {
      nombre: 'Verde Carreras Británico',
      variable: '$color-british-green',
      hex: '#143628',
      uso: 'Cabecera, pie, titulares y superficies institucionales',
    },
    {
      nombre: 'Burdeos Clásico',
      variable: '$color-burgundy',
      hex: '#6B1D2F',
      uso: 'Acción principal, acentos de cronometraje y estado activo',
    },
    {
      nombre: 'Cuero Clásico',
      variable: '$color-leather',
      hex: '#8B4513',
      uso: 'Subtítulos técnicos, etiquetas de etapa y detalles',
    },
    {
      nombre: 'Cuero Claro / Ámbar',
      variable: '$color-leather-light',
      hex: '#C68B59',
      uso: 'Anillo de foco WCAG (:focus-visible) y filetes decorativos',
    },
    {
      nombre: 'Cromo Pulido',
      variable: '$color-chrome',
      hex: '#D4D8DD',
      uso: 'Bordes de tarjetas, divisores y detalles metálicos',
    },
    {
      nombre: 'Crema Papel',
      variable: '$color-cream',
      hex: '#F7F4EE',
      uso: 'Fondo principal de lectura y planos técnicos',
    },
    {
      nombre: 'Tinta Grafito',
      variable: '$color-ink',
      hex: '#1C1E21',
      uso: 'Texto principal de alto contraste sobre fondos claros',
    },
  ];
}
