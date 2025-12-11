import { Component, OnInit, ViewChild, ElementRef, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TacheService } from '../../core/services/tache.service';
import { Tache } from '../../core/models/tache.model';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-taches',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './taches.html',
  styleUrls: []
})
export class TachesComponent implements OnInit {
  user: User | null = null;
  toutesTaches = signal<Tache[]>([]);
  selectedTache: Tache | null = null;
  selectedFilesBase64: string[] = [];

  tachesUtilisateur = computed(() => {
    if (!this.user?.email) return [];
    return this.toutesTaches().filter(tache => {
      const tacheEmail = typeof tache.utilisateur === 'string' 
        ? tache.utilisateur 
        : (tache.utilisateur as any)?.email;
      return tacheEmail === this.user!.email;
    });
  });
  
  tachesTotal = computed(() => this.tachesUtilisateur().length);
  tachesAFaire = computed(() => this.tachesUtilisateur().filter(t => t.statut === 'A_FAIRE').length);
  tachesEnCours = computed(() => this.tachesUtilisateur().filter(t => t.statut === 'EN_COURS').length);
  tachesTerminees = computed(() => this.tachesUtilisateur().filter(t => t.statut === 'FAIT').length);
  
  nouvelleTache = '';
  nouvelleDescription = '';
  selectedFiles: File[] = [];
  filter = 'all';

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  constructor(private tacheService: TacheService) {}

  ngOnInit(): void {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      this.user = JSON.parse(userStr) as User;
      this.loadTaches();
    }
  }

  loadTaches() {
    this.tacheService.listeTaches().subscribe(taches => {
      this.toutesTaches.set(taches);
    });
  }

onFileSelected(event: any) {
  const files: FileList = event.target.files;
  this.selectedFiles = [];
  this.selectedFilesBase64 = []; // vide le tableau à chaque sélection

  for (let i = 0; i < files.length; i++) {
    const file = files.item(i)!;
    this.selectedFiles.push(file);

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      this.selectedFilesBase64.push(base64); // stocke la string
    };
    reader.readAsDataURL(file);
  }
}



  openFileInput() {
    this.fileInput.nativeElement.click();
  }

addTache() {
  if (this.nouvelleTache.trim() && this.user?.email) {
    this.tacheService.ajouterTache(
  this.nouvelleTache,
  this.nouvelleDescription || '',
  'A_FAIRE',
  this.user.email,
  this.selectedFilesBase64 // ici on envoie le tableau de strings base64
)
.subscribe({
      next: () => {
        this.nouvelleTache = '';
        this.nouvelleDescription = '';
        this.selectedFiles = [];
        this.selectedFilesBase64 = [];
        this.loadTaches();
      }
    });
  }
}


  showTacheDetails(tache: Tache, event?: MouseEvent) {
    if (event) event.stopPropagation();
    this.selectedTache = this.selectedTache === tache ? null : tache;
  }

  toggleTache(tache: Tache, event?: MouseEvent) {
    if (event) event.stopPropagation();
    
    let nouveauStatut: string;
    switch (tache.statut) {
      case 'A_FAIRE': nouveauStatut = 'EN_COURS'; break;
      case 'EN_COURS': nouveauStatut = 'FAIT'; break;
      case 'FAIT': nouveauStatut = 'A_FAIRE'; break;
      default: return;
    }
    
    this.tacheService.updateTache(tache.id!, nouveauStatut).subscribe({
      next: () => this.loadTaches()
    });
  }

  deleteTache(id: number, event?: MouseEvent) {
    if (event) event.stopPropagation();
    this.tacheService.supprimerTache(id).subscribe({
      next: () => this.loadTaches()
    });
  }

  get filteredTaches() {
    let taches = this.tachesUtilisateur();
    if (this.filter === 'a-faire') return taches.filter(t => t.statut === 'A_FAIRE');
    if (this.filter === 'en-cours') return taches.filter(t => t.statut === 'EN_COURS');
    if (this.filter === 'terminee') return taches.filter(t => t.statut === 'FAIT');
    return taches;
  }

  getStatutLabel(statut: string): string {
    switch (statut) {
      case 'A_FAIRE': return 'À faire';
      case 'EN_COURS': return 'En cours';
      case 'FAIT': return 'Terminée';
      default: return statut;
    }
  }
}
