import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Produit, ProduitService } from '../../produit';

@Component({
  selector: 'app-detail-produit',
  imports: [RouterLink, CommonModule, CurrencyPipe],
  templateUrl: './detail-produit.html',
  styleUrl: './detail-produit.css',
})
export class DetailProduitComponent implements OnInit {
  id = '';
  produit: Produit | undefined;

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.produit = this.produitService.getById(+this.id);
  }
}
