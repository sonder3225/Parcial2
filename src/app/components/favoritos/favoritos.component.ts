import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FavoritosService, FavoritoItem } from '../../core/services/favoritos.service';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './favoritos.component.html',
  styleUrls: ['./favoritos.component.css']
})
export class FavoritosComponent {
  favoritos: FavoritoItem[] = [];

  constructor(private favService: FavoritosService, private router: Router) {
    this.favService.favoritos$.subscribe(list => this.favoritos = list);
  }

  ir(item: FavoritoItem) {
    const ruta = item.ruta === 'heroe' ? '/heroe' : '/villano';
    this.router.navigate([ruta, item.idx]);
  }

  eliminar(item: FavoritoItem) {
    this.favService.eliminar(item.idx, item.ruta);
  }
}
