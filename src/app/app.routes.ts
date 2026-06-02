import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Services } from './pages/services/services';
import { Projects } from './pages/projects/projects';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: Services },
  { path: 'projects', component: Projects },
  { path: '**', redirectTo: '' }
];
