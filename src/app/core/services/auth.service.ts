import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  inscription(nom: string, prenom: string, email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/inscription`, { nom, prenom, email, password });
  }

  connexion(email: string, password: string): Observable<{ user: User }> {
    return this.http.post<{ user: User }>(`${this.apiUrl}/connexion`, { email, password });
  }

  logout() {
    localStorage.removeItem('user');
  }

  getUser(): User | null {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  }
}
