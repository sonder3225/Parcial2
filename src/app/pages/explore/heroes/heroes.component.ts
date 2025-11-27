import { Component } from '@angular/core';
import { HeroesService } from '../../../core/services/heroes.service';
import { Heroe } from '../../../core/models/heroes.interface';
import { HeroeTarjetaComponent } from '../../../shared/components/heroe-tarjeta/heroe-tarjeta.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-heroes',
  standalone: true,
  imports: [CommonModule, HeroeTarjetaComponent],
  templateUrl: './heroes.component.html',
  styleUrls: ['./heroes.component.css']
})
export class HeroesComponent {

  heroes: Heroe[] = [];
  constructor( private _heroesService: HeroesService ){
    console.log("Constructor del componente heroes");
  }

  ngOnInit(): void{
    console.log("Inicio el NgOnInit")
    this.heroes = this._heroesService.getHeroes();
  }


}
