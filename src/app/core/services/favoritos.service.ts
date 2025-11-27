import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface FavoritoItem {
  idx: number;
  ruta: 'heroe' | 'villano';
  nombre: string;
  img?: string;
}

@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private storageKey = 'mis_favoritos_v1';
  private _favoritos: FavoritoItem[] = [];
  private _subject = new BehaviorSubject<FavoritoItem[]>([]);

  favoritos$ = this._subject.asObservable();

  constructor() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      this._favoritos = raw ? JSON.parse(raw) : [];
      this._subject.next(this._favoritos.slice());
    } catch (e) {
      this._favoritos = [];
      this._subject.next([]);
    }
  }

  private persist() {
    localStorage.setItem(this.storageKey, JSON.stringify(this._favoritos));
    this._subject.next(this._favoritos.slice());
  }

  agregar(f: FavoritoItem) {
    if (!this._favoritos.find(x => x.idx === f.idx && x.ruta === f.ruta)) {
      this._favoritos.push(f);
      this.persist();
    }
  }

  eliminar(idx: number, ruta: 'heroe' | 'villano') {
    this._favoritos = this._favoritos.filter(x => !(x.idx === idx && x.ruta === ruta));
    this.persist();
  }

  esFavorito(idx: number, ruta: 'heroe' | 'villano') {
    return !!this._favoritos.find(x => x.idx === idx && x.ruta === ruta);
  }

  obtenerTodos() {
    return this._favoritos.slice();
  }
}
