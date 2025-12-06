import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LucideAngularModule, Plane, Hotel } from 'lucide-angular';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent {
  constructor(private router: Router) { }

  // Méthode pour rediriger vers VoyagesComponent
  goToVoyages() {
    this.router.navigate(['/voyages']);
  }

  // Méthode de déconnexion
  logout() {
    localStorage.removeItem('access_token');
    this.router.navigate(['/login']);
  }
}
