import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Produit, ProduitService } from '../../produit';

@Component({
  selector: 'app-produits',
  imports: [RouterLink, CommonModule, CurrencyPipe],
  templateUrl: './produits.html',
  styleUrl: './produits.css',
})
export class ProduitsComponent implements OnInit {
  produits: Produit[] = [];

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.produits = this.produitService.getAll();
  }
}
