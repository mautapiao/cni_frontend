import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DefaultBackendService {

  //private apiUrl = 'https://15pe79tui0.execute-api.us-east-1.amazonaws.com/';

    //private apiUrl = 'http://localhost:8080/mensaje';
  
    private apiUrl = 'http://localhost:8081/bff';

  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  constructor(private http: HttpClient) {}

   public consumirBackend() {
     const body = {
       key: 'Hola mundo'
     };

  //   //return this.http.post(this.apiUrl, body, this.httpOptions);
     return this.http.get(this.apiUrl,  this.httpOptions);

   }

  public getUsuario(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}