import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Heroe } from '../../../core/models/heroes.interface';
import { HeroesService } from '../../../core/services/heroes.service';
import { HeroeTarjetaComponent } from '../../../shared/components/heroe-tarjeta/heroe-tarjeta.component';

@Component({
  selector: 'app-villanos',
  standalone: true,
  imports: [CommonModule, HeroeTarjetaComponent],
  templateUrl: './villanos.component.html',
  styleUrls: ['./villanos.component.css']
})
export class VillanosComponent {
  villanos: Heroe[] = [];
  constructor(private _heroesService: HeroesService){ }

  ngOnInit(): void{
    this.villanos = this._heroesService.getVillanos();
  }
}
