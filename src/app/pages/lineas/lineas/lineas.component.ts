import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Linea, LineasService } from '../../../service/lineas.service';

@Component({
  selector: 'app-lineas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './lineas.component.html',
  styleUrl: './lineas.component.css'
})
export class LineasComponent implements OnInit {
  lineas: Linea[] = [];
  loading = false;
  errorMsg = '';

  editingId: number | null = null;

  form = this.fb.group({
    descripcion: ['', [Validators.required, Validators.maxLength(250)]],
    usuarioId: [null as number | null, [Validators.required]],
  });

  constructor(private fb: FormBuilder, private lineasService: LineasService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.loading = true;
    this.errorMsg = '';

    this.lineasService.listar().subscribe({
      next: (data) => {
        this.lineas = data ?? [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg =
          this.toErrorMessage(err) || 'No se pudo cargar el listado de líneas.';
      },
    });
  }

  onCrearNueva(): void {
    this.editingId = null;
    this.form.reset();
  }

  onEditar(linea: Linea): void {
    this.editingId = linea.id;

    this.form.patchValue({
      descripcion: linea.descripcion,
      usuarioId: linea.usuario?.id ?? null,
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

    const payload = {
      descripcion: this.form.value.descripcion!.trim(),
      usuario: { id: Number(this.form.value.usuarioId) },
    };

    this.loading = true;
    this.errorMsg = '';

    const request$ =
      this.editingId == null
        ? this.lineasService.crear(payload)
        : this.lineasService.actualizar(this.editingId, payload);

    request$.subscribe({
      next: () => {
        this.loading = false;
        this.onCancelarEdicion();
        this.cargar();
      },
      error: (err) => {
        console.log('ERROR GUARDAR LINEA:', err);

        this.loading = false;
        this.errorMsg =
          this.toErrorMessage(err) || 'No se pudo guardar la línea.';
      },
    });

    console.log('EDITING ID:', this.editingId);
    console.log('PAYLOAD:', payload);
  }

  onEliminar(linea: Linea): void {
    const ok = confirm(
      `¿Eliminar la línea ID ${linea.id} (${linea.descripcion})?`
    );
    if (!ok) return;

    this.loading = true;
    this.errorMsg = '';

    this.lineasService.eliminar(linea.id).subscribe({
      next: () => {
        this.loading = false;
        this.cargar();
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg =
          this.toErrorMessage(err) || 'No se pudo eliminar la línea.';
      },
    });
  }

  get descripcionInvalid(): boolean {
    const c = this.form.get('descripcion');
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  get usuarioIdInvalid(): boolean {
    const c = this.form.get('usuarioId');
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
