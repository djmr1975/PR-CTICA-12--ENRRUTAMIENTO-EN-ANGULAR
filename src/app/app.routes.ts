
import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Bulbasaur } from './components/bulbasaur/bulbasaur';
import { Ivysaur } from './components/ivysaur/ivysaur';
import { Venusaur } from './components/venusaur/venusaur';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'bulbasaur', component: Bulbasaur },

  { path: 'bulbasaur/:nivel', component: Bulbasaur },

  { path: 'ivysaur', component: Ivysaur },

  { path: 'venusaur', component: Venusaur },

  { path: '**', redirectTo: '' }

];
