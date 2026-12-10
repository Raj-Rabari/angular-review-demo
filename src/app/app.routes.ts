import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./users/directory/directory.component').then((m) => m.DirectoryComponent),
  },
];
