import { Routes } from '@angular/router';
import { concatMap, debounce, exhaustMap, filter, forkJoin, mergeMap, switchMap } from 'rxjs';
import { ForkJoin } from './fork-join/fork-join';
import { SwitchMap } from './switch-map/switch-map';
import { MergeMap } from './merge-map/merge-map';
import { ConcatMap } from './concat-map/concat-map';
import { ExhaustMap } from './exhaust-map/exhaust-map';
import { Debouncing } from './debouncing/debouncing';
import { Filter } from './filter/filter';
import { Debouncetwo } from './debouncetwo/debouncetwo';

export const routes: Routes = [
//   { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'forkjoin', component: ForkJoin },
  { path: 'mergemap', component: MergeMap },
  { path: 'switchmap', component: SwitchMap },
  { path: 'exhaustmap', component: ExhaustMap },
  { path: 'concatMap', component: ConcatMap },
  { path: 'debounce', component: Debouncing },
  { path: 'filter', component: Filter },
  { path: 'debouncetwo', component: Debouncetwo },

   
  
];
