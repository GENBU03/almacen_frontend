import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  error: string = '';

  constructor(private router: Router, private http: HttpClient) {}

  login() {
    // Llamada al backend
    this.http.post<any>('http://localhost:8080/api/auth/login', {
      username: this.username,
      password: this.password
    }).subscribe({
      next: (data) => {
        // Guardar token y rol en localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('rol', JSON.stringify(data.rol));
        localStorage.setItem('username', data.username);

        // Redirigir al dashboard
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.error = 'Usuario o contraseña incorrectos';
        console.error('Error login:', err);
      }
    });
  }
}