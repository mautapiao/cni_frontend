import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

type Estado = 'EN_RUTA'|'DETENIDO'|'EN_PANNE';
type Card = { patente:string; chofer:string; estado:Estado; ruta:string; interseccion:string; };

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  running = true;
  lastUpdated = new Date().toISOString().slice(0,19).replace('T',' ');
  filter: 'ALL'|Estado = 'ALL';
  q = '';

  data: Card[] = [
    { patente:'ABC-101', chofer:'Mendoza', estado:'EN_PANNE', ruta:'Av. Javier Prado', interseccion:'con Av. San Luis' },
    { patente:'ABC-102', chofer:'Sánchez', estado:'EN_PANNE', ruta:'Panamericana Sur', interseccion:'Km 18' },
    { patente:'ABC-103', chofer:'Rojas', estado:'DETENIDO', ruta:'Av. Brasil', interseccion:'con Bolívar' },
    { patente:'ABC-104', chofer:'Gutiérrez', estado:'DETENIDO', ruta:'Av. La Marina', interseccion:'con Sucre' },
    { patente:'ABC-105', chofer:'Flores', estado:'EN_RUTA', ruta:'Av. Arequipa', interseccion:'con Angamos' },
    { patente:'ABC-106', chofer:'Cárdenas', estado:'DETENIDO', ruta:'Av. Canadá', interseccion:'con Aviación' },
  ];

  get filtered() {
    const q = this.q.trim().toLowerCase();
    return this.data
      .filter(x => this.filter==='ALL' ? true : x.estado===this.filter)
      .filter(x => !q ? true : (x.patente.toLowerCase().includes(q) || x.chofer.toLowerCase().includes(q)));
  }

  get kpis() {
    const total = this.data.length;
    const ruta = this.data.filter(x => x.estado==='EN_RUTA').length;
    const det  = this.data.filter(x => x.estado==='DETENIDO').length;
    const pan  = this.data.filter(x => x.estado==='EN_PANNE').length;
    return { total, ruta, det, pan };
  }

  toggle() { this.running = !this.running; }
  refresh() { this.lastUpdated = new Date().toISOString().slice(0,19).replace('T',' '); }
}
