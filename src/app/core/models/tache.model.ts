import { StatutTache } from './statut-tache.enum';
import { User } from './user.model';

export interface Tache {
  id?: number;
  titre: string;
  description: string;
  statut: string;
  utilisateur: string;
  fichiers?: string[];
}
