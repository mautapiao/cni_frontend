import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Bus, BusesService } from '../../../service/buses.service';

@Component({
  selector: 'app-buses',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './buses.component.html',
  styleUrl: './buses.component.css'
})
export class BusesComponent implements OnInit{
  
buses: Bus[] = [];
  loading = false;
  errorMsg = '';

  editingId: number | null = null;

  form = this.fb.group({
    patente: ['', [Validators.required, Validators.maxLength(20)]],
    chofer: ['', [Validators.required, Validators.maxLength(120)]],
    lineaId: [null as number | null, [Validators.required]],
  });

  constructor(private fb: FormBuilder, private busesService: BusesService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.loading = true;
    this.errorMsg = '';

    this.busesService.listar().subscribe({
      next: (data) => {
        this.buses = data ?? [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = this.toErrorMessage(err) || 'No se pudo cargar el listado de buses.';
      },
    });
  }

  onCrearNuevo(): void {
    this.editingId = null;
    this.form.reset();
  }

  onEditar(bus: Bus): void {
    this.editingId = bus.id;

    this.form.patchValue({
      patente: bus.patente,
      chofer: bus.chofer,
      lineaId: bus.linea?.id ?? null,
    });
  }

  onCancelarEdicion(): void {
    this.editingId = null;
    this.form.reset();
  }

  onGuardar(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const lineaId = Number(this.form.value.lineaId);

  const payload = {
    patente: this.form.value.patente!.trim(),
    chofer: this.form.value.chofer!.trim(),
    linea: { id: lineaId },
  } as const;

  this.loading = true;
  this.errorMsg = '';

  if (this.editingId == null) {
    console.log('POST /bff/api/buses -> payload:', payload);

    this.busesService.crear(payload).subscribe({
      next: () => {
        this.loading = false;
        this.onCancelarEdicion();
        this.cargar();
      },
      error: (err) => {
        console.log('ERROR CREAR BUS:', err);
        this.loading = false;
        this.errorMsg = this.toErrorMessage(err) || 'No se pudo crear el bus.';
      },
    });
  } else {
    console.log(`PUT /bff/api/buses/${this.editingId} -> payload:`, payload);

    this.busesService.actualizar(this.editingId, payload).subscribe({
      next: () => {
        this.loading = false;
        this.onCancelarEdicion();
        this.cargar();
      },
      error: (err) => {
        console.log('ERROR ACTUALIZAR BUS:', err);
        this.loading = false;
        this.errorMsg = this.toErrorMessage(err) || 'No se pudo actualizar el bus.';
      },
    });
  }
}

  onEliminar(bus: Bus): void {
    const ok = confirm(`¿Eliminar el bus ID ${bus.id} (${bus.patente})?`);
    if (!ok) return;

    this.loading = true;
    this.errorMsg = '';

    this.busesService.eliminar(bus.id).subscribe({
      next: () => {
        this.loading = false;
        this.cargar();
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = this.toErrorMessage(err) || 'No se pudo eliminar el bus.';
      },
    });
  }

  get patenteInvalid(): boolean {
    const c = this.form.get('patente');
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  get choferInvalid(): boolean {
    const c = this.form.get('chofer');
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  get lineaIdInvalid(): boolean {
    const c = this.form.get('lineaId');
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  private toErrorMessage(err: any): string {
    const e = err?.error;

    if (!e) return err?.message ?? 'Error desconocido';
    if (typeof e === 'string') return e;
    if (e.message && typeof e.message === 'string') return e.message;
    if (e.error && typeof e.error === 'string') return e.error;

    return JSON.stringify(e);
  }
}