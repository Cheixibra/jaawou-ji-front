import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private baseUrl = 'http://localhost:8000/api/reservations'; // API Laravel pour les réservations

  constructor(private http: HttpClient) {}

  // Récupérer toutes les réservations
  getReservations(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  // Récupérer une réservation par ID
  getReservationById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  // Créer une nouvelle réservation
  createReservation(data: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, data);
  }

  // Mettre à jour une réservation
  updateReservation(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }

  // Supprimer une réservation
  deleteReservation(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
