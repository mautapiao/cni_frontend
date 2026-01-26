import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Bus {
  id: number;
  patente: string;
  chofer: string;
  linea: { id: number };
}

export interface BusUpsert {
  patente: string;
  chofer: string;
  linea: { id: number };
}

@Injectable({ providedIn: 'root' })
export class BusesService {
  //private readonly baseUrl = 'http://localhost:8081/bff/api/buses';
  //private readonly baseUrl = ' http://100.50.182.201:8081/bff/api/buses';
  private readonly baseUrl = 'https://ztgfi7hrce.execute-api.us-east-1.amazonaws.com/bff/api/buses';

  constructor(private http: HttpClient) {}

  listar(): Observable<Bus[]> {
    return this.http.get<Bus[]>(this.baseUrl);
  }

  crear(payload: BusUpsert): Observable<Bus> {
    return this.http.post<Bus>(this.baseUrl, payload);
  }

  actualizar(id: number, payload: BusUpsert): Observable<Bus> {
    return this.http.put<Bus>(`${this.baseUrl}/${id}`, payload);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
