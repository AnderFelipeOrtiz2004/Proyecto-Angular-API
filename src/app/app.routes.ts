import { Routes } from '@angular/router';
import { RickList } from './Recipes/rick-list/rick-list';
import { RickRecipes } from './Recipes/rick-recipes/rick-recipes';
import { SimpsonRecipes } from './Recipes/simpson-recipes/simpson-recipes';
import { SimpsonList } from './Recipes/simpson-list/simpson-list';
import { DragonRecipes } from './Recipes/dragon-recipes/dragon-recipes';
import { DragonList } from './Recipes/dragon-list/dragon-list';


export const routes: Routes = [
 { path: '', redirectTo: 'rick-list', pathMatch: 'full' },

  { path: 'rick-list', component: RickList },
  { path: 'rick-recipes/:id', component: RickRecipes },

  { path: 'simpson-list', component: SimpsonList },
  { path: 'simpson-recipes/:id', component: SimpsonRecipes },

  { path: 'dragon-list', component: DragonList},
  { path: 'dragon-recipes/:id', component: DragonRecipes },

  { path: '**', redirectTo: 'rick-list' }

];