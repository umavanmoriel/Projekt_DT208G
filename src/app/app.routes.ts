import { Routes } from '@angular/router';
import { Notfound } from './notfound/notfound';
import { Startpage } from './startpage/startpage';
import { SavedCourses } from './saved-courses/saved-courses';

export const routes: Routes = [
    { path: 'startpage', component: Startpage},
    { path: 'about', component: SavedCourses },
    { path: '', redirectTo: '/startpage', pathMatch: 'full' },
    { path: '404', component: Notfound },
    { path: '**', component: Notfound }
];