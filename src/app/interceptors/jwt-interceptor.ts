import { HttpInterceptorFn } from '@angular/common/http';

export const JwtInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('🔐 Interceptor ejecutado');

  const token = localStorage.getItem('token');
  console.log('📦 Token:', token);

  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('✅ Request clonado con Authorization header');
    return next(cloned);
  }

  return next(req);
};