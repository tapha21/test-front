import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:8000/api/admin';

  constructor(private http: HttpClient) {}

  listeUtilisateurs(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/utilisateurs`);
  }
}