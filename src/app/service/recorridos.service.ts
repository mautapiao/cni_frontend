import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Usuario {
  id: number;
  email: string;
  rol: string;
  activo: number;
}

export interface Linea {
  id: number;
  descripcion: string;
  usuario?: Usuario;
}

export interface Bus {
  id: number;
  patente: string;
  chofer: string;
  linea?: Linea;
}

export type EstadoRecorrido = 'EN_RUTA' | 'DETENIDO' | 'EN_PANNE' | string;

export interface Recorrido {
  id: number;
  fecha: string;
  ruta: string;
  interseccion: string;
  estado: string;
  latitud?: number;
  longitud?: number;
  busId: number;
  lineaId?: number;
}

@Injectable({ providedIn: 'root' })
export class RecorridosService {
  //private readonly baseUrl = 'http://localhost:8081/bff/api/recorridos';
  //private readonly baseUrl = 'http://100.50.182.201:8081/bff/api/recorridos';
  private readonly baseUrl = 'https://ztgfi7hrce.execute-api.us-east-1.amazonaws.com/bff/api/recorridos';

  constructor(private http: HttpClient) {}

  listar(busId?: number, lineaId?: number): Observable<Recorrido[]> {
    let params = new HttpParams();
    if (busId != null) params = params.set('busId', busId);
    if (lineaId != null) params = params.set('lineaId', lineaId);

    return this.http.get<Recorrido[]>(this.baseUrl, { params });
  }
}