import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Login } from './pages/login/login';

export const routes: Routes = [
    { path:"", component: Inicio},
    { path:"login", component: Login}
];
