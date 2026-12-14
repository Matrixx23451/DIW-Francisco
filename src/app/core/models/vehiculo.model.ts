export type CategoriaVehiculo =
  | 'Pre-1960'
  | 'GT Clásicos'
  | 'Turismos Históricos'
  | 'Sport';

export interface Vehiculo {
  id: number;
  dorsal: string;
  marca: string;
  modelo: string;
  anio: number;
  categoria: CategoriaVehiculo;
  potenciaCv: number;
  cilindrada: string;
  pais: string;
  piloto: string;
  copiloto: string;
  destacado: boolean;
  imagen: string;
  resumen: string;
  historialDeportivo: string[];
}

export interface InscripcionConfirmada {
  dorsalAsignado: string;
  piloto: string;
  copiloto: string;
  email: string;
  telefono: string;
  marca: string;
  modelo: string;
  anio: number;
  matricula: string;
  categoria: CategoriaVehiculo;
  fechaRegistro: string;
}
