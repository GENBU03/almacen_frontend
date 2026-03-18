import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
providedIn: 'root'
})
export class SeriesService {

private apiUrl = 'http://localhost:8080/api/series';

constructor(private http: HttpClient) {}

listar(): Observable<any[]> {
return this.http.get<any[]>(this.apiUrl);
}

guardar(serie: any): Observable<any> {
return this.http.post<any>(this.apiUrl, serie);
}

actualizar(id: number, serie: any): Observable<any> {
return this.http.put<any>(`${this.apiUrl}/${id}`, serie);
}

eliminar(id: number): Observable<any> {
return this.http.delete(`${this.apiUrl}/${id}`);
}

}