import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProduitService, Produit } from '../../../produit';

@Component({
  selector: 'app-admin-produits',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './admin-produits.html',
  styleUrls: ['./admin-produits.css']
})
export class AdminProduitsComponent implements OnInit {
  produits: Produit[] = [];

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.produits = this.produitService.getAll();
  }
}