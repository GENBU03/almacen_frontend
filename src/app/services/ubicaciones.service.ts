import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UbicacionesService {

  private apiUrl = 'http://localhost:8080/api/ubicaciones';

  constructor(private http: HttpClient) {}

  listar(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  buscar(id:number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  guardar(ubicacion:any): Observable<any> {
    return this.http.post(this.apiUrl, ubicacion);
  }

  actualizar(id:number, ubicacion:any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, ubicacion);
  }

  eliminar(id:number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}