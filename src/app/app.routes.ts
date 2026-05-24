import { Routes } from '@angular/router';
import { AccueilComponent }         from './pages/accueil/accueil';
import { ProduitsComponent }        from './pages/produits/produits';
import { DetailProduitComponent }   from './pages/detail-produit/detail-produit';
import { ContactComponent }         from './pages/contact/contact';
import { LoginComponent }           from './pages/login/login';
import { AdminComponent }           from './pages/admin/admin';
import { AdminDashboardComponent }  from './pages/admin/admin-dashboard/admin-dashboard';
import { AdminUsersComponent }      from './pages/admin/admin-users/admin-users';
import { AdminProduitsComponent }   from './pages/admin/admin-produits/admin-produits';
import { PageIntrouvableComponent } from './pages/page-introuvable/page-introuvable';
import { authGuard }                from './auth-guard';

export const routes: Routes = [
  // Redirection racine
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },

  // Routes principales
  { path: 'accueil',  component: AccueilComponent  },
  { path: 'produits', component: ProduitsComponent  },
  { path: 'contact',  component: ContactComponent   },
  { path: 'login',    component: LoginComponent     },

  // Route paramétrée — AVANT le wildcard
  { path: 'produits/:id', component: DetailProduitComponent },

  // Route protégée avec routes imbriquées
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard],
    children: [
      { path: '',        component: AdminDashboardComponent }, // /admin
      { path: 'users',   component: AdminUsersComponent     }, // /admin/users
      { path: 'produits',component: AdminProduitsComponent  }, // /admin/produits
    ]
  },

  // Wildcard — TOUJOURS EN DERNIER
  { path: '**', component: PageIntrouvableComponent },
];