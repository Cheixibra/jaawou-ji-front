import { NgModule } from '@angular/core';
import { BrowserModule, HammerModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgOptimizedImage, CommonModule } from "@angular/common";
import { BaseChartDirective } from 'ng2-charts';
import { PieChartModule } from "@swimlane/ngx-charts";
import { LucideAngularModule, Plane, Calendar, DollarSign, Edit, Trash2, Search, LayoutGrid, Table2, X, Save, Hotel } from 'lucide-angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Composants standalone (importés, pas déclarés)
import { LoginComponent } from "./components/login/login.component";
import { RegisterComponent } from "./components/register/register.component";
import { ReservationsComponent } from './components/reservations/reservations.component';
import { HeaderComponent } from './shared/header/header.component';

// Composants du module (déclarés)
import { VoyagesComponent } from './components/voyages/voyages.component';
import { ClientsComponent } from './components/clients/clients.component';
import { HomePageComponent } from './home-page/home-page.component';
import { ContactComponent } from './contact/contact.component';
import { FooterComponent } from './footer/footer.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UsersManagementComponent } from './users-management/users-management.component';
import { VoyagesManagementComponent } from './voyages-management/voyages-management.component';
import { ReservationsManagementComponent } from './reservations-management/reservations-management.component';

@NgModule({
  declarations: [
    // Composants du module uniquement
    AppComponent,
    VoyagesComponent,
    ClientsComponent,
    HomePageComponent,
    ContactComponent,
    FooterComponent,
    DashboardComponent,
    UsersManagementComponent,
    VoyagesManagementComponent,
    ReservationsManagementComponent,
  ],
  imports: [
    // Modules Angular de base
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    HammerModule,
    NgOptimizedImage,

    // Lucide Icons
    LucideAngularModule.pick({ Plane, Calendar, DollarSign, Edit, Trash2, Search, LayoutGrid, Table2, X, Save, Hotel }),

    // Modules de graphiques
    BaseChartDirective,
    PieChartModule,

    // Composants standalone
    LoginComponent,
    RegisterComponent,
    ReservationsComponent,
    HeaderComponent,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
