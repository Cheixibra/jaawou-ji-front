import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VoyageService {

  private apiUrl = 'http://localhost:8000/api/voyages'; // Remplacez par votre URL API Laravel

  constructor(private http: HttpClient) {}

  // Charger tous les voyages
  getVoyages(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Mettre à jour un voyage
  updateVoyage(id: number, voyageData: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, voyageData);
  }

  // Rechercher des voyages
  searchVoyages(params: any): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/search`, { params });
  }

  // Supprimer un voyage
  deleteVoyage(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
