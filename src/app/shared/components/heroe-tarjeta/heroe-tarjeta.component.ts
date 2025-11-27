import { Component, Input } from '@angular/core';
import { Heroe } from '../../../core/models/heroes.interface';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-heroe-tarjeta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './heroe-tarjeta.component.html',
  styleUrls: ['./heroe-tarjeta.component.css']
})
export class HeroeTarjetaComponent {
  @Input() heroe: any = {};
  @Input() index: number = 0;
  @Input() ruta: string = 'heroe';

  constructor( private _router: Router){}
  ngOnInit(): void {
    console.log(this.heroe);
  }
  verHeroe(){
   this._router.navigate(['/' + this.ruta, this.index]);
  }

  // Convert a metric value (0-100) to a filled-star count (0-5)
  filledStars(value: number | undefined | null){
    const v = Number(value || 0);
    const clamped = Math.max(0, Math.min(100, v));
    const stars = Math.round((clamped / 100) * 5);
    return Array.from({ length: 5 }, (_, i) => i < stars);
  }
}
