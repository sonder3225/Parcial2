import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';
import { Heroe } from '../models/heroes.interface';

interface RawCharacter {
  id: string;
  name: string;
  aliases?: string[];
  universe?: string;
  affiliation?: string;
  powerStats?: { intelligence?: number; strength?: number; speed?: number };
  powers?: string[];
  weaknesses?: string[];
  firstAppearance?: number;
  rating?: number;
  image?: string;
  links?: Record<string,string>;
}

@Injectable({ providedIn: 'root' })
export class CharactersService {
  private readonly URL = 'assets/data/characters.json';
  constructor(private http: HttpClient) {}

  getCharacters(): Observable<Heroe[]> {
    return this.http.get<RawCharacter[]>(this.URL).pipe(
      tap(list => console.debug('[CharactersService] fetched', Array.isArray(list) ? list.length : typeof list)),
      map(list => (list || []).map((r, idx) => this.mapToHeroe(r, idx))),
      tap(mapped => console.debug('[CharactersService] mapped to Heroe[] length=', mapped.length)),
      catchError(err => {
        console.error('[CharactersService] error loading characters.json', err);
        return of([] as Heroe[]);
      })
    );
  }

  private mapToHeroe(r: RawCharacter, idx: number): Heroe {
    return {
      nombre: r.name || 'Unknown',
      bio: (r.powers && r.powers.length) ? r.powers.join(', ') : (r.links?.['wiki'] || ''),
      img: r.image ? r.image.replace(/^assets\//, 'img/') : (r.image || ''),
      aparicion: r.firstAppearance ? r.firstAppearance.toString() : '',
      casa: r.universe || '',
      alias: r.aliases || [],
      poderes: r.powers || [],
      habilidades: [],
      debilidades: r.weaknesses || [],
      altura: undefined,
      ocupacion: r.affiliation === 'Hero' ? 'Héroe' : r.affiliation === 'Villain' ? 'Villano' : r.affiliation,
      teams: [],
      metricas: {
        fuerza: r.powerStats?.strength || 0,
        velocidad: r.powerStats?.speed || 0,
        inteligencia: r.powerStats?.intelligence || 0
      },
      idx
    } as Heroe;
  }
}
/* CharactersService: mock-local integration was reverted.
   Keeping this file as a harmless stub to avoid accidental imports during migration.
*/

export {};
