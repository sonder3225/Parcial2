import { Component } from '@angular/core';
import { HeroesService } from '../../../core/services/heroes.service';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FavoritosService } from '../../../core/services/favoritos.service';

@Component({
  selector: 'app-villano',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './villano.component.html',
  styleUrls: ['./villano.component.css']
})
export class VillanoComponent {
  villano: any = {};
  esFavorito: boolean = false;
  
  filledStars(value: number | undefined | null){
    const v = Number(value || 0);
    const clamped = Math.max(0, Math.min(100, v));
    const stars = Math.round((clamped / 100) * 5);
    return Array.from({ length: 5 }, (_, i) => i < stars);
  }
  constructor(
    private _heroesService: HeroesService,
    private _activatedRoute: ActivatedRoute,
    private _favoritosService: FavoritosService
    , private _router: Router
  ){
    this._activatedRoute.params.subscribe( params => {
      this.villano = this._heroesService.getVillano( params['id'] );
      this.esFavorito = this._verificarFavorito(params['id']);
    })
  }

  shareMessage: string = '';

  getShareUrl(){
    const origin = (typeof window !== 'undefined' && window.location) ? window.location.origin : '';
    const idx = Number(this.villano?.idx ?? this.villano?.id ?? 0);
    return `${origin}/villano/${idx}`;
  }

  async share(){
    try{
      const url = this.getShareUrl();
      if (navigator && (navigator as any).clipboard && (navigator as any).clipboard.writeText){
        await (navigator as any).clipboard.writeText(url);
        this.shareMessage = 'Enlace copiado al portapapeles';
      } else {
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
    return this._favoritosService?.esFavorito(Number(id), 'villano') ?? false;
  }

  toggleFavorito(){
    const idx = Number(this.villano?.idx ?? this.villano?.id ?? 0);
    if(this._favoritosService.esFavorito(idx, 'villano')){
      this._favoritosService.eliminar(idx, 'villano');
      this.esFavorito = false;
    } else {
      this._favoritosService.agregar({ idx, ruta: 'villano', nombre: this.villano.nombre, img: this.villano.img });
      this.esFavorito = true;
    }
  }
}
