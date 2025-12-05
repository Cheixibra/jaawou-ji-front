import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VoyagesComponent } from './components/voyages/voyages.component';
import { ReservationsComponent } from './components/reservations/reservations.component';
import { ClientsComponent } from './components/clients/clients.component';
import { HomePageComponent } from './home-page/home-page.component';
import { DashboardComponent } from "./dashboard/dashboard.component";
import { UsersManagementComponent } from "./users-management/users-management.component";
import { VoyagesManagementComponent } from "./voyages-management/voyages-management.component";
import { ReservationsManagementComponent } from "./reservations-management/reservations-management.component";
// import { authGuard } from "./guards/auth.guard"; // Commenté temporairement pour tests sans backend
import { RegisterComponent } from "./components/register/register.component";
import { LoginComponent } from "./components/login/login.component";

const routes: Routes = [
  // Routes publiques (authentification)
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },

  // Page d'accueil (accessible après connexion)
  {
    path: 'homepage',
    component: HomePageComponent,
    // canActivate: [authGuard] // Commenté temporairement pour tests
  },

  // Routes pour les clients
  {
    path: 'voyages',
    component: VoyagesComponent
  },
  {
    path: 'reservations',
    component: ReservationsComponent
  },
  {
    path: 'clients',
    component: ClientsComponent
  },

  // Routes administrateur (protégées)
  {
    path: 'dashboard',
    component: DashboardComponent,
    // canActivate: [authGuard], // Commenté temporairement pour tests
    data: { role: 'admin' }
  },
  {
    path: 'users',
    component: UsersManagementComponent,
    // canActivate: [authGuard], // Commenté temporairement pour tests
    data: { role: 'admin' }
  },
  {
    path: 'voyages-management',
    component: VoyagesManagementComponent,
    // canActivate: [authGuard], // Commenté temporairement pour tests
    data: { role: 'admin' }
  },
  {
    path: 'reservations-management',
    component: ReservationsManagementComponent,
    // canActivate: [authGuard], // Commenté temporairement pour tests
    data: { role: 'admin' }
  },

  // Redirection par défaut
  {
    path: '',
    redirectTo: '/homepage',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/homepage'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
