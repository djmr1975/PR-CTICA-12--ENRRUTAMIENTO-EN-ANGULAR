

import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-bulbasaur',
  standalone: true,
  imports: [RouterLink],
  template: `

<div class="pokemon-container">

<img src="img/bulbasaur1.png" routerLink="/bulbasaur/16">

<div class="pokemon-text">

<h2>Bulbasaur</h2>

<p>
Tras nacer, crece alimentándose durante un tiempo
de los nutrientes que contiene el bulbo de su lomo.
</p>

<button routerLink="/ivysaur">
Evolucionar
</button>

</div>

</div>

`
})
export class Bulbasaur implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {

    this.route.params.subscribe(params => {

      const nivel = Number(params['nivel'])

      if (!nivel) return

      if (nivel >= 1 && nivel <= 15) {

        this.router.navigate(['/bulbasaur'])

      }

      else if (nivel >= 16 && nivel <= 31) {

        this.router.navigate(['/ivysaur'])

      }

      else if (nivel >= 32 && nivel <= 100) {

        this.router.navigate(['/venusaur'])

      }

    })

  }

}

