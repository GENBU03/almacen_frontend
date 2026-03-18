import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {

  username: string | null = '';
  rol: any;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    this.username = localStorage.getItem('username');
    this.rol = JSON.parse(localStorage.getItem('rol') || '{}');
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}