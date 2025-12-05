import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import jwtDecode from 'jwt-decode';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // Vérifie si un token est présent
  const token = localStorage.getItem('access_token');
  console.log('Token récupéré :', token);

  if (!token) {
    console.log('Aucun token trouvé. Redirection vers /login.');
    router.navigate(['/login']);
    return false;
  }

  try {
    // Décoder le token
    const decodedToken: any = jwtDecode(token);
    console.log('Token décodé :', decodedToken);

    const userRole = decodedToken.role; // Récupère le rôle
    console.log('Rôle utilisateur :', userRole);

    // Vérifie si la route nécessite un rôle spécifique
    const requiredRole = route.data?.['role'];
    console.log('Rôle requis pour cette route :', requiredRole);

    if (requiredRole && userRole !== requiredRole) {
      alert('Accès refusé. Rôle insuffisant.');
      router.navigate(['/homepage']);
      return false;
    }

    console.log('Accès autorisé.');
    return true;
  } catch (error) {
    console.error('Erreur lors du décodage du token :', error);
    router.navigate(['/login']);
    return false;
  }
};
