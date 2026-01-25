import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { RecorridosService, Recorrido } from '../../service/recorridos.service';

type Estado = 'EN_RUTA' | 'DETENIDO' | 'EN_PANNE' | 'OTRO';

interface BusEstado {
  busId: number;
  patente: string;
  chofer: string;
  estado: Estado;
  ruta: string;
  interseccion: string;
  fecha: string;
  lineaId?: number;
  lineaDesc?: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  loading = false;
  errorMsg = '';

  totalBuses = 0;
  enRuta = 0;
  detenidos = 0;
  enPanne = 0;

  busesEstado: BusEstado[] = [];

  filtroEstado: 'TODOS' | 'EN_RUTA' | 'DETENIDO' | 'EN_PANNE' = 'TODOS';
  searchText = '';

  constructor(private recorridosService: RecorridosService) {}

  ngOnInit(): void {
    this.cargarRecorridos();
  }

  cargarRecorridos(): void {
    this.loading = true;
    this.errorMsg = '';

    this.recorridosService.listar().subscribe({
      next: (recorridos) => {
        const lastByBus = this.ultimoRecorridoPorBus(recorridos ?? []);
        this.busesEstado = lastByBus;

        this.totalBuses = lastByBus.length;
        this.enRuta = lastByBus.filter((x) => x.estado === 'EN_RUTA').length;
        this.detenidos = lastByBus.filter((x) => x.estado === 'DETENIDO').length;
        this.enPanne = lastByBus.filter((x) => x.estado === 'EN_PANNE').length;

        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg =
          this.toErrorMessage(err) || 'No se pudieron cargar los recorridos.';
      },
    });
  }

  private ultimoRecorridoPorBus(recorridos: Recorrido[]): BusEstado[] {
  const map = new Map<number, Recorrido>();

  for (const r of recorridos) {
    const id = r.busId;              // ✅ ahora viene plano
    if (id == null) continue;

    const prev = map.get(id);
    if (!prev) {
      map.set(id, r);
      continue;
    }

    const prevDate = new Date(prev.fecha).getTime();
    const currDate = new Date(r.fecha).getTime();
    if (currDate > prevDate) map.set(id, r);
  }

  return Array.from(map.values())
    .map((r) => ({
      busId: r.busId,
      patente: `Bus #${r.busId}`,     // ✅ placeholder
      chofer: '—',                    // ✅ placeholder
      estado: this.normalizarEstado(r.estado),
      ruta: r.ruta,
      interseccion: r.interseccion,
      fecha: r.fecha,
      lineaId: r.lineaId,
      lineaDesc: r.lineaId ? `Línea #${r.lineaId}` : undefined,
    }))
    .sort((a, b) => a.busId - b.busId);
  }

  private normalizarEstado(s: string): Estado {
    const v = (s ?? '').trim().toUpperCase();
    if (v === 'EN_RUTA') return 'EN_RUTA';
    if (v === 'DETENIDO') return 'DETENIDO';
    if (v === 'EN_PANNE') return 'EN_PANNE';
    return 'OTRO';
  }

  get busesFiltrados(): BusEstado[] {
    let list = this.busesEstado;

    if (this.filtroEstado !== 'TODOS') {
      list = list.filter((x) => x.estado === this.filtroEstado);
    }

    const q = this.searchText.trim().toLowerCase();
    if (q) {
      list = list.filter(x =>
      String(x.busId).includes(q) ||
      (x.lineaId != null && String(x.lineaId).includes(q)) ||
      x.patente.toLowerCase().includes(q) ||
      x.chofer.toLowerCase().includes(q)
    );
    }

    return list;
  }

  setFiltro(f: 'TODOS' | 'EN_RUTA' | 'DETENIDO' | 'EN_PANNE'): void {
    this.filtroEstado = f;
  }

  badgeClass(e: Estado): string {
    switch (e) {
      case 'EN_RUTA':
        return 'badge ruta';
      case 'DETENIDO':
        return 'badge detenido';
      case 'EN_PANNE':
        return 'badge panne';
      default:
        return 'badge otro';
    }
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
