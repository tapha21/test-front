export enum RoleUtilisateur {
  USER = 'ROLE_USER',
  ADMIN = 'ROLE_ADMIN'
}

export interface User {
  id?: number;   
  nom: string;        
  prenom: string;        
  email: string;         // email unique
  roles?: RoleUtilisateur[]; // tableau de rôles
  motDePasse?: string;   
}