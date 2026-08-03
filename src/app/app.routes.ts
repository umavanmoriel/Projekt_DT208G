import { Routes } from '@angular/router';
import { Notfound } from './notfound/notfound';
import { Startpage } from './startpage/startpage';
import { About } from './about/about';

export const routes: Routes = [
    { path: 'startpage', component: Startpage},
    { path: 'about', component: About },
    { path: '', redirectTo: '/startpage', pathMatch: 'full' },
    { path: '404', component: Notfound },
    { path: '**', component: Notfound }
];