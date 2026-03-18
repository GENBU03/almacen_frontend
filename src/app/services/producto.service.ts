import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
providedIn: 'root'
})
export class ProductoService {

private apiUrl = 'http://localhost:8080/api/productos';

constructor(private http: HttpClient) {}

listar(): Observable<any[]> {
console.log('🌐 Llamando a GET', this.apiUrl);
return this.http.get<any[]>(this.apiUrl);
}

guardar(producto: any): Observable<any> {
return this.http.post<any>(this.apiUrl, producto);
}

crear(producto: any): Observable<any> {
return this.http.post<any>(this.apiUrl, producto);
}

actualizar(id: number, producto: any): Observable<any> {
return this.http.put<any>(`${this.apiUrl}/${id}`, producto);
}

eliminar(id: number): Observable<any> { 
return this.http.delete(`${this.apiUrl}/${id}`); 
}

generarCodigo(categoriaId: number): Observable<string> {
return this.http.get(`${this.apiUrl}/generar-codigo/${categoriaId}`, { responseType: 'text' });
}
}