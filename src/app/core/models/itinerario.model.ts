export interface TramoItinerario {
  id: number;
  codigo: string;
  hora: string;
  titulo: string;
  ubicacion: string;
  tipo: 'Verificación' | 'Regularidad' | 'Neutralización' | 'Ceremonia';
  distanciaKm: number;
  desnivelM: number;
  velocidadMedia: string;
  descripcion: string;
}

export interface ItinerarioEvento {
  evento: string;
  fecha: string;
  sede: string;
  distanciaTotalKm: number;
  desnivelAcumuladoM: number;
  tramos: TramoItinerario[];
}
