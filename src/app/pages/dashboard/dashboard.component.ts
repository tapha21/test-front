import { Component, OnInit, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TacheService } from '../../core/services/tache.service';
import { Tache } from '../../core/models/tache.model';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: []
})
export class DashboardComponent implements OnInit {
  user: User | null = null;
  taches = signal<Tache[]>([]);
  showTachesEnCours = false;
  showTachesAFaire = false;

  totalTaches = computed(() => this.getUserTaches().length);
  tachesTerminees = computed(() => this.getUserTaches().filter(t => t.statut === 'FAIT').length);
  tachesEnCours = computed(() => this.getUserTaches().filter(t => t.statut === 'EN_COURS'));
  tachesAFaire = computed(() => this.getUserTaches().filter(t => t.statut === 'A_FAIRE'));
  progression = computed(() => {
    const total = this.totalTaches();
    return total > 0 ? (this.tachesTerminees() / total) * 100 : 0;
  });

  constructor(
    private router: Router,
    private tacheService: TacheService
  ) {}

ngOnInit(): void {
  const userStr = localStorage.getItem('user');
  console.log('🔍 LOCALSTORAGE USER:', userStr);
  
  if (userStr) {
    this.user = JSON.parse(userStr) as User;
    this.loadStats();
  }
}

private loadStats() {
  if (!this.user?.email) return;
  
  this.tacheService.listeTaches().subscribe(taches => {
    this.taches.set(taches);
    
    for (const tache of taches) {
      if ((typeof tache.utilisateur !== 'string') && 
          (tache.utilisateur as any).email === this.user!.email) {
        
        const userData = tache.utilisateur as { prenom: string; nom: string };
        this.user!.prenom = userData.prenom;
        this.user!.nom = userData.nom;
        
        localStorage.setItem('user', JSON.stringify(this.user));
        break;
      }
    }
  });
}



  private getUserTaches(): Tache[] {
    const allTaches = this.taches();
    const userEmail = this.user?.email;

    return allTaches.filter(tache => {
      const tacheEmail = typeof tache.utilisateur === 'string' 
        ? tache.utilisateur 
        : (tache.utilisateur as any)?.email;
      return tacheEmail === userEmail;
    });
  }

  getStatutLabel(statut: string): string {
    switch (statut) {
      case 'A_FAIRE': return 'À faire';
      case 'EN_COURS': return 'En cours';
      case 'FAIT': return 'Terminée';
      default: return statut;
    }
  }

  toggleTachesEnCours() {
    this.showTachesEnCours = !this.showTachesEnCours;
    this.showTachesAFaire = false;
  }

  toggleTachesAFaire() {
    this.showTachesAFaire = !this.showTachesAFaire;
    this.showTachesEnCours = false;
  }

  goToTaches() {
    this.router.navigate(['/taches']);
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
