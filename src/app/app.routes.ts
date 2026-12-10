import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./users/directory/directory.component').then((m) => m.DirectoryComponent),
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./users/search/user-search.component').then((m) => m.UserSearchComponent),
  },
];
