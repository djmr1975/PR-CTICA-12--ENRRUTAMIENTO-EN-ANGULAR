

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-venusaur',
  standalone: true,
  imports: [RouterLink],
  template: `

<div class="pokemon-container">

<img
src="img/venasaur3.png"
>

<div class="pokemon-text">

<h2>Venusaur</h2>

<p>
Puede convertir la luz del sol en energía.
Por esa razón, es más poderoso en verano.
</p>

<button routerLink="/ivysaur">
Retroceder
</button>

</div>

</div>

`
})
export class Venusaur { }

