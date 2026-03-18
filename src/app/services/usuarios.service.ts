import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  private apiUrl = 'http://localhost:8080/api/usuarios';

  constructor(private http: HttpClient) {}

  listar(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  buscar(id:number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  guardar(usuario:any): Observable<any> {
    return this.http.post(this.apiUrl, usuario);
  }

  actualizar(id:number, usuario:any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, usuario);
  }

  eliminar(id:number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}