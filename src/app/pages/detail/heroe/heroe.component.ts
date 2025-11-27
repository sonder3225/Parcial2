import { Component } from '@angular/core';
import { HeroesService } from '../../../core/services/heroes.service';
import { FavoritosService } from '../../../core/services/favoritos.service';
import { ActivatedRoute, RouterLink} from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-heroe',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './heroe.component.html',
  styleUrls: ['./heroe.component.css']
})
export class HeroeComponent {
  heroe: any = {};
  esFavorito: boolean = false;
  
  // Convert metric value (0-100) to boolean array for 5 stars
  filledStars(value: number | undefined | null){
    const v = Number(value || 0);
    const clamped = Math.max(0, Math.min(100, v));
    const stars = Math.round((clamped / 100) * 5);
    return Array.from({ length: 5 }, (_, i) => i < stars);
  }
  constructor(
   private _heroeService: HeroesService,
   private _activatedRoute: ActivatedRoute,
   private _favoritosService: FavoritosService
    , private _router: Router
  ) {
    this._activatedRoute.params.subscribe( params => {
      this.heroe = this._heroeService.getHeroe( params['id'] );
      console.log(params['id']);
      this.esFavorito = this._verificarFavorito(params['id']);
    })
   }

  shareMessage: string = '';

  getShareUrl(){
    const origin = (typeof window !== 'undefined' && window.location) ? window.location.origin : '';
    const idx = Number(this.heroe?.idx ?? this.heroe?.id ?? 0);
    return `${origin}/heroe/${idx}`;
  }

  async share(){
    try{
      const url = this.getShareUrl();
      if (navigator && (navigator as any).clipboard && (navigator as any).clipboard.writeText){
        await (navigator as any).clipboard.writeText(url);
        this.shareMessage = 'Enlace copiado al portapapeles';
      } else {
        // fallback: prompt so user can copy
        window.prompt('Copie el enlace:', url);
        this.shareMessage = 'Enlace listo para copiar';
      }
      setTimeout(() => this.shareMessage = '', 3000);
    } catch(e){
      console.error(e);
      window.prompt('Copie el enlace:', this.getShareUrl());
    }
  }

   private _verificarFavorito(id: number) {
     return this._favoritosService?.esFavorito(Number(id), 'heroe') ?? false;
   }

   toggleFavorito(){
     const idx = Number(this.heroe?.idx ?? this.heroe?.id ?? 0);
     if(this._favoritosService.esFavorito(idx, 'heroe')){
       this._favoritosService.eliminar(idx, 'heroe');
       this.esFavorito = false;
     } else {
       this._favoritosService.agregar({ idx, ruta: 'heroe', nombre: this.heroe.nombre, img: this.heroe.img });
       this.esFavorito = true;
     }
   }

}
