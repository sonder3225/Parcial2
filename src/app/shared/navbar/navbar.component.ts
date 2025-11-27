import { Component } from '@angular/core';
import { RouterLink, Router } from "@angular/router";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

   showFilters: boolean = false;
    selectedUniverse: string = 'all';
    selectedUniverses: string[] = [];
      sortMode: string = '';
      sortPowers: boolean = false;

   constructor(private _router: Router){

   }

  toggleFilters(){
    this.showFilters = !this.showFilters;
  }

  toggleUniverse(univ: string, ev: any){
    const checked = !!ev.target.checked;
    if (checked){
      // add if not present
      if (!this.selectedUniverses.includes(univ)) this.selectedUniverses.push(univ);
    } else {
      this.selectedUniverses = this.selectedUniverses.filter(u => u !== univ);
    }
    // navigate immediately to show results for selected universes (empty query means list all in those universes)
    const u = (this.selectedUniverses && this.selectedUniverses.length) ? this.selectedUniverses.join(',') : 'all';
    const s = this.sortMode ? this.sortMode : '';
    const p = this.sortPowers ? '1' : '';
    this._router.navigate(['/search'], { queryParams: { q: '', u, s, p } });
  }

  clearUniverses(){
    this.selectedUniverses = [];
    // navigate to search with 'all' so page can update
    const s = this.sortMode ? this.sortMode : '';
    const p = this.sortPowers ? '1' : '';
    this._router.navigate(['/search'], { queryParams: { q: '', u: 'all', s, p } });
  }

  setSort(mode: string){
    this.sortMode = mode || '';
    const u = (this.selectedUniverses && this.selectedUniverses.length) ? this.selectedUniverses.join(',') : 'all';
    const s = this.sortMode || '';
    const p = this.sortPowers ? '1' : '';
    this._router.navigate(['/search'], { queryParams: { q: '', u, s, p } });
  }

  toggleSortPowers(ev: any){
    this.sortPowers = !!(ev && ev.target && (ev.target as HTMLInputElement).checked);
    const u = (this.selectedUniverses && this.selectedUniverses.length) ? this.selectedUniverses.join(',') : 'all';
    const s = this.sortMode || '';
    const p = this.sortPowers ? '1' : '';
    this._router.navigate(['/search'], { queryParams: { q: '', u, s, p } });
  }

  buscarHeroe(termino: string){
    const t = (termino || '').toString().trim();
    if (!t) return;
    const u = (this.selectedUniverses && this.selectedUniverses.length) ? this.selectedUniverses.join(',') : 'all';
    const s = this.sortMode ? this.sortMode : '';
    // navigate to search page using query params so the page can accept filters
    const p = this.sortPowers ? '1' : '';
    this._router.navigate(['/search'], { queryParams: { q: t, u, s, p } });
  }

}
