import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './inscription.html',
})
export class InscriptionComponent {
  nom = '';
  prenom = '';
  email = '';
  password = '';
  confirmPassword = '';

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    if (this.password !== this.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    if (!this.nom.trim() || !this.prenom.trim()) {
      alert('Nom et prénom obligatoires');
      return;
    }

    this.authService.inscription(this.nom, this.prenom, this.email, this.password).subscribe({
      next: () => {
        alert('Compte créé avec succès');
        this.router.navigate(['/login']);
      },
      error: () => alert("Erreur lors de l'inscription")
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
