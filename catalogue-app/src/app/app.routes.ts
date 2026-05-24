import { Routes } from '@angular/router';
import { AccueilComponent } from './pages/accueil/accueil';
import { ProduitsComponent } from './pages/produits/produits';
import { DetailProduitComponent } from './pages/detail-produit/detail-produit';
import { ContactComponent } from './pages/contact/contact';
import { LoginComponent } from './pages/login/login';
import { PageIntrouvableComponent } from './pages/page-introuvable/page-introuvable';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard';
import { AdminUsersComponent } from './pages/admin/admin-users/admin-users';
import { AdminProduitsComponent } from './pages/admin/admin-produits/admin-produits';
import { authGuard } from './auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  { path: 'accueil', component: AccueilComponent },
  { path: 'produits/:id', component: DetailProduitComponent },
  { path: 'produits', component: ProduitsComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin').then((m) => m.AdminComponent),
    canActivate: [authGuard],
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'users', component: AdminUsersComponent },
      { path: 'produits', component: AdminProduitsComponent },
    ],
  },
  { path: '**', component: PageIntrouvableComponent },
];
