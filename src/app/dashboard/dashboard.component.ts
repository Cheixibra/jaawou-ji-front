// dashboard.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  constructor(private router: Router) { }

  // Données pour le graphique
  view: [number, number] = [700, 400];
  legend: boolean = true;
  doughnut: boolean = true;
  labels: boolean = true;
  pieChartData = [
    { name: 'Voyages Confirmés', value: 120 },
    { name: 'Voyages En Attente', value: 80 },
    { name: 'Voyages Annulés', value: 40 }
  ];

  // Méthode de déconnexion
  logout() {
    localStorage.removeItem('access_token');
    this.router.navigate(['/login']);
  }

  // Navigation
  navigateTo(route: string) {
    this.router.navigate([route]);
  }

}
