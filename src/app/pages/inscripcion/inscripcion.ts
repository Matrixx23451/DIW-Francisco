import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import {
  CategoriaVehiculo,
  InscripcionConfirmada,
} from '../../core/models/vehiculo.model';
import { RallyService } from '../../core/services/rally-service';

@Component({
  selector: 'app-inscripcion',
  imports: [ReactiveFormsModule],
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.scss',
})
export class Inscripcion {
  private fb = inject(FormBuilder);
  private rallyService = inject(RallyService);

  readonly categorias: CategoriaVehiculo[] = [
    'Pre-1960',
    'GT Clásicos',
    'Turismos Históricos',
    'Sport',
  ];

  readonly confirmacion = signal<InscripcionConfirmada | null>(null);
  readonly enviadoConErrores = signal<boolean>(false);

  readonly formulario = this.fb.nonNullable.group({
    piloto: ['', [Validators.required, Validators.minLength(3)]],
    copiloto: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: [
      '',
      [Validators.required, Validators.pattern(/^[0-9+\s-]{9,15}$/)],
    ],
    marca: ['', [Validators.required, Validators.minLength(2)]],
    modelo: ['', [Validators.required, Validators.minLength(2)]],
    anio: [
      1968,
      [Validators.required, Validators.min(1920), Validators.max(1985)],
    ],
    matricula: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[A-Za-z0-9-]{4,12}$/),
      ],
    ],
    categoria: ['GT Clásicos' as CategoriaVehiculo, [Validators.required]],
    aceptaReglamento: [false, [Validators.requiredTrue]],
  });

  tieneError(campo: keyof typeof this.formulario.controls): boolean {
    const control = this.formulario.controls[campo];
    return control.invalid && (control.dirty || control.touched || this.enviadoConErrores());
  }

  enviarInscripcion(): void {
    if (this.formulario.invalid) {
      this.enviadoConErrores.set(true);
      this.formulario.markAllAsTouched();
      return;
    }

    const valores = this.formulario.getRawValue();
    const resultado = this.rallyService.registrarInscripcion({
      piloto: valores.piloto,
      copiloto: valores.copiloto,
      email: valores.email,
      telefono: valores.telefono,
      marca: valores.marca,
      modelo: valores.modelo,
      anio: Number(valores.anio),
      matricula: valores.matricula.toUpperCase(),
      categoria: valores.categoria,
    });

    this.confirmacion.set(resultado);
    this.enviadoConErrores.set(false);
  }

  nuevaInscripcion(): void {
    this.confirmacion.set(null);
    this.enviadoConErrores.set(false);
    this.formulario.reset({
      piloto: '',
      copiloto: '',
      email: '',
      telefono: '',
      marca: '',
      modelo: '',
      anio: 1968,
      matricula: '',
      categoria: 'GT Clásicos',
      aceptaReglamento: false,
    });
  }
}
