import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'about', loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent) },
  { path: 'heroes', loadComponent: () => import('./pages/explore/heroes/heroes.component').then(m => m.HeroesComponent) },
  { path: 'search', loadComponent: () => import('./pages/explore/search/search.component').then(m => m.SearchComponent) },
  { path: 'search/:termino', loadComponent: () => import('./pages/explore/search/search.component').then(m => m.SearchComponent) },
  { path: 'heroe/:id', loadComponent: () => import('./pages/detail/heroe/heroe.component').then(m => m.HeroeComponent) },
  { path: 'villanos', loadComponent: () => import('./pages/explore/villanos/villanos.component').then(m => m.VillanosComponent) },
  { path: 'villano/:id', loadComponent: () => import('./pages/detail/villano/villano.component').then(m => m.VillanoComponent) },
  { path: 'favoritos', loadComponent: () => import('./pages/favorites/favoritos/favoritos.component').then(m => m.FavoritosComponent) },
  { path: 'ajustes', loadComponent: () => import('./pages/settings/ajustes/ajustes.component').then(m => m.AjustesComponent) },
  { path: '**', redirectTo: 'home' }
];
