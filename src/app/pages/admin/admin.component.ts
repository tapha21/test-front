import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { TacheService } from '../../core/services/tache.service';
import { User } from '../../core/models/user.model';
import { Tache } from '../../core/models/tache.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin.html',
  styleUrls: []
})
export class AdminComponent implements OnInit {
  utilisateurs: User[] = [];
  tachesAdmin: Tache[] = [];

  constructor(
    private userService: UserService, 
    private tacheService: TacheService
  ) {}

  ngOnInit(): void {
    this.loadUtilisateurs();
    // this.loadTachesAdmin();
  }

  loadUtilisateurs() {
    this.userService.listeUtilisateurs().subscribe({
      next: (users) => this.utilisateurs = users,
      error: (err) => console.error('Erreur utilisateurs:', err)
    });
  }

//   loadTachesAdmin() {
//     this.tacheService.listeTachesAdmin().subscribe({
//       next: (taches) => this.tachesAdmin = taches,
//       error: (err) => console.error('Erreur taches admin:', err)
//     });
//   }
}
export default AdminComponent;
