import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);

  const token = localStorage.getItem('token');
  const rolString = localStorage.getItem('rol');

  if (!token || !rolString) {
    return router.createUrlTree(['/login']);
  }

  const rol = JSON.parse(rolString);

  if (rol.nombre !== 'Administrador') {
    return router.createUrlTree(['/login']);
  }

  return true;
};