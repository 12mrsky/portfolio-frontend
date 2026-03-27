import { Routes } from '@angular/router';
import { ProjectsComponent } from './projects-component/projects-component';

export const routes: Routes = [
  {
    path: '',
    component: ProjectsComponent
  },
  {
    path: 'projects',
    component: ProjectsComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];