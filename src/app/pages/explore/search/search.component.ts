import { Component } from '@angular/core';
import { Heroe } from '../../../core/models/heroes.interface';
import { ActivatedRoute, Router } from '@angular/router';
import { HeroesService } from '../../../core/services/heroes.service';
import { NgIf, CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { HeroeTarjetaComponent } from '../../../shared/components/heroe-tarjeta/heroe-tarjeta.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, NgIf, HeroeTarjetaComponent],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  results: Array<{ item: Heroe; ruta: 'heroe' | 'villano'; idx: number }> = [];
  termino: string = '';
  terminoInput: string = '';
  selectedUniverse: string = 'all';
  selectedUniverses: string[] = [];
  sortMode: string = '';
  sortPowers: boolean = false;

  constructor(
    private _activatedRoute: ActivatedRoute,
    private _heroesService: HeroesService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    // React to route param or query param
    this._activatedRoute.params.subscribe(params => {
      if (params['termino']) {
        this.termino = params['termino'];
        this.terminoInput = this.termino;
        this.doSearch(this.termino);
      }
    });
    this._activatedRoute.queryParams.subscribe(q => {
      const hasQ = q.hasOwnProperty('q') && (q['q'] !== null && q['q'] !== undefined && (q['q'] + '').trim().length > 0);
      const u = q['u'] || 'all';
      // support comma-separated list
      this.selectedUniverses = (u === 'all') ? [] : (u + '').split(',').map((s: string) => s.trim()).filter((s: string) => s.length > 0);
      this.selectedUniverse = (this.selectedUniverses.length === 0) ? 'all' : this.selectedUniverses[0];
      // sort param: 'az' | 'rating' | ''
      this.sortMode = (q['s'] === 'az' || q['s'] === 'rating') ? q['s'] : '';
      // sortPowers param: '1' means enabled
      this.sortPowers = (q['p'] === '1');

      if (hasQ) {
        this.termino = q['q'];
        this.terminoInput = this.termino;
        this.doSearch(this.termino, this.selectedUniverses);
      } else {
        // no search term provided — if universes selected, list all in those universes
        if (this.selectedUniverses.length > 0) {
          this.termino = '';
          this.terminoInput = '';
          this.results = this._heroesService.buscarHeroes('', this.selectedUniverses);
        } else {
          // no term and no filters -> show ALL characters (heroes + villanos)
          this.termino = '';
          this.terminoInput = '';
          this.results = this._heroesService.buscarHeroes('', 'all');
        }
        this.applySortAndPowers();
      }
    });
  }

  onToggleSel(univ: string, ev: any){
    const checked = !!ev.target.checked;
    if (checked){
      if (!this.selectedUniverses.includes(univ)) this.selectedUniverses.push(univ);
    } else {
      this.selectedUniverses = this.selectedUniverses.filter(u => u !== univ);
    }
    // immediately re-run search/list for selected universes
    this.doSearch(this.terminoInput, this.selectedUniverses);
  }

  onToggleSort(ev: any){
    const checked = !!(ev && ev.target && (ev.target as HTMLInputElement).checked);
    this.sortMode = checked ? 'az' : '';
    // re-run search with new sort
    this.doSearch(this.terminoInput, this.selectedUniverses);
  }

  onToggleSortPowers(ev: any){
    const checked = !!(ev && ev.target && (ev.target as HTMLInputElement).checked);
    this.sortPowers = checked;
    this.doSearch(this.terminoInput, this.selectedUniverses);
  }

  onSetSort(mode: string){
    this.sortMode = mode || '';
    this.doSearch(this.terminoInput, this.selectedUniverses);
  }

  rating(h: Heroe){
    const m = h.metricas || {} as any;
    const f = Number(m.fuerza || 0);
    const v = Number(m.velocidad || 0);
    const i = Number(m.inteligencia || 0);
    return f + v + i;
  }

  doSearch(term: string, universes: string[] = []){
    const t = (term || '').toString().trim();
    this.termino = t;
    // If term is empty but universes selected, list all matching universes
    if (!t) {
      if (universes && universes.length) {
        this.results = this._heroesService.buscarHeroes('', universes);
        this.applySortAndPowers();
        const uParam = universes.join(',');
        const sParam = this.sortMode ? this.sortMode : '';
        const pParam = this.sortPowers ? '1' : '0';
        this._router.navigate(['/search'], { queryParams: { q: '', u: uParam, s: sParam, p: pParam } });
        return;
      }
      // no universes selected -> list all
      this.results = this._heroesService.buscarHeroes('', 'all');
      this.applySortAndPowers();
      // update URL to reflect all
      const sParam = this.sortMode ? this.sortMode : '';
      const pParam = this.sortPowers ? '1' : '0';
      this._router.navigate(['/search'], { queryParams: { q: '', u: 'all', s: sParam, p: pParam } });
      return;
    }
    this.results = this._heroesService.buscarHeroes(t, universes);
    this.applySortAndPowers();
    // update URL so it's shareable (use query params)
    const uParam = (universes && universes.length) ? universes.join(',') : 'all';
    const sParam = this.sortMode ? this.sortMode : '';
    const pParam = this.sortPowers ? '1' : '0';
    this._router.navigate(['/search'], { queryParams: { q: t, u: uParam, s: sParam, p: pParam } });
  }

  private applySortAndPowers(){
    if (!this.results) return;
    // If sortPowers is enabled, sort results by the first letter of the first power (A->Z).
    // Characters without powers are placed at the end.
    if (this.sortPowers){
      const firstPowerLetter = (r: any) => {
        try {
          const p = r && r.item && Array.isArray(r.item.poderes) && r.item.poderes.length ? (r.item.poderes[0] || '') : '';
          const s = (p || '').toString().trim();
          if (!s) return '';
          // remove diacritics for consistent ordering
          const normalized = s.normalize ? s.normalize('NFD').replace(/[ -\u036f]/g, '') : s;
          return normalized.charAt(0).toUpperCase();
        } catch(e){ return ''; }
      };

      this.results.sort((a,b) => {
        const aHas = a && a.item && Array.isArray(a.item.poderes) && a.item.poderes.length > 0;
        const bHas = b && b.item && Array.isArray(b.item.poderes) && b.item.poderes.length > 0;
        if (!aHas && !bHas) return 0;
        if (!aHas) return 1; // a goes after b
        if (!bHas) return -1; // b goes after a
        const aL = (firstPowerLetter(a) || '').toString();
        const bL = (firstPowerLetter(b) || '').toString();
        if (aL !== bL) return aL.localeCompare(bL);
        // tie-breaker: if rating sort requested, use rating desc, otherwise by name
        if (this.sortMode === 'rating') return this.rating(b.item) - this.rating(a.item);
        return a.item.nombre.localeCompare(b.item.nombre);
      });
      return;
    }

    if (this.sortMode === 'az') this.results.sort((a,b) => a.item.nombre.localeCompare(b.item.nombre));
    if (this.sortMode === 'rating') this.results.sort((a,b) => (this.rating(b.item) - this.rating(a.item)));
  }

}
