

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ivysaur',
  standalone: true,
  imports: [RouterLink],
  template: `

<div class="pokemon-container">

<img
src="img/ivysaur2.png"
routerLink="/bulbasaur/32"
>

<div class="pokemon-text">

<h2>Ivysaur</h2>

<p>
Cuanta más luz solar recibe, más aumenta su fuerza
y más se desarrolla el capullo que tiene en el lomo.
</p>

<button routerLink="/venusaur">
Evolucionar
</button>

<br>

<button routerLink="/bulbasaur">
Retroceder
</button>

</div>

</div>

`
})
export class Ivysaur { }


