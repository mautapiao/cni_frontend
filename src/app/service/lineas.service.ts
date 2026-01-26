import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface UsuarioRef {
  id: number;
  email?: string;
  rol?: string;
  activo?: number;
}

export interface Linea {
  id: number;
  descripcion: string;
  usuario: UsuarioRef;
}

export interface LineaUpsert {
  descripcion: string;
  usuario: { id: number };
}

@Injectable({ providedIn: 'root' })
export class LineasService {
  //private readonly baseUrl = 'http://localhost:8081/bff/api/lineas';
   //private readonly baseUrl = 'http://100.50.182.201:8081/bff/api/lineas';
   private readonly baseUrl = 'https://ztgfi7hrce.execute-api.us-east-1.amazonaws.com/bff/api/lineas';

  constructor(private http: HttpClient) {}

  listar(): Observable<Linea[]> {
    return this.http.get<Linea[]>(this.baseUrl);
  }

  obtenerPorId(id: number): Observable<Linea> {
    return this.http.get<Linea>(`${this.baseUrl}/${id}`);
  }

  crear(payload: LineaUpsert): Observable<Linea> {
    return this.http.post<Linea>(this.baseUrl, payload);
  }

  actualizar(id: number, payload: LineaUpsert): Observable<Linea> {
    return this.http.put<Linea>(`${this.baseUrl}/${id}`, payload);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}