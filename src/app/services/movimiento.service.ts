import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
providedIn: 'root'
})
export class MovimientoService {

private apiUrl = 'http://localhost:8080/api/movimientos';

constructor(private http: HttpClient) {}

listar(): Observable<any[]> {
return this.http.get<any[]>(this.apiUrl);
}

buscar(id:number): Observable<any> {
return this.http.get(`${this.apiUrl}/${id}`);
}

guardar(movimiento:any): Observable<any> {
return this.http.post(this.apiUrl, movimiento);
}

actualizar(id:number, movimiento:any): Observable<any> {
return this.http.put(`${this.apiUrl}/${id}`, movimiento);
}

eliminar(id:number): Observable<any> {
return this.http.delete(`${this.apiUrl}/${id}`);
}

}