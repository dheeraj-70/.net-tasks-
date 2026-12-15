import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Student App | Home' },
  { path: '**', redirectTo: '' },
];
