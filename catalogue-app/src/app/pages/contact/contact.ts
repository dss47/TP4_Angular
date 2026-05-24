import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  nom = '';
  email = '';
  message = '';

  constructor(private router: Router) {}

  envoyer(): void {
    if (this.nom && this.email && this.message) {
      this.router.navigate(['/accueil']);
    }
  }

  rechercherProduit(terme: string): void {
    this.router.navigate(['/produits'], {
      queryParams: { q: terme, tri: 'prix' },
    });
  }
}
