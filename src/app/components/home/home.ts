
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `

<h1>Pokédex Evolutiva - DJMR</h1>

<p>
En esta aplicación puedes ver la evolución de Bulbasaur.
</p>

<button routerLink="/bulbasaur">
Ver evolución
</button>

`
})
export class Home { }

