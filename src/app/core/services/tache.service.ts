import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tache } from '../models/tache.model';

@Injectable({
  providedIn: 'root'
})
export class TacheService {
  private apiUrl = 'http://localhost:8000/api/taches';

  constructor(private http: HttpClient) {}

  listeTaches(): Observable<Tache[]> {
    return this.http.get<Tache[]>(this.apiUrl);
  }

  detailTache(id: number): Observable<Tache> {
    return this.http.get<Tache>(`${this.apiUrl}/${id}`);
  }

ajouterTache(
  titre: string,
  description: string,
  statut: string,
  emailUser: string,
  fichiers?: string[] // <-- tableau de base64
): Observable<any> {
  // Ici on envoie juste un JSON
  return this.http.post(`${this.apiUrl}/ajouter`, { titre, description, statut, emailUser, fichiers });
}


  supprimerTache(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/supprimer/${id}`);
  }

  updateTache(id: number, statut: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/update/${id}`, { statut });
  }
}