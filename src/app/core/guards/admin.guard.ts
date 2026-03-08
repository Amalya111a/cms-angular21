import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, take } from 'rxjs/operators';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.user$.pipe(
    take(1),
    map(user => {
      if (user && user.roles?.admin) {
        return true;
      } else {
        console.error('Access denied - Admins only!');
        router.navigate(['/login']);
        return false;
      }
    })
  );
};