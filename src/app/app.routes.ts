import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Know } from './pages/know/know';
import { Record } from './pages/record/record';
import { Enter } from './pages/enter/enter';

export const routes: Routes = [
    {path: '', component : Home},
    {path: 'conocenos', component : Know},
    {path: 'registro', component : Record},
    {path: 'ingresar', component : Enter},
    {path: '**', redirectTo : ''}
];
