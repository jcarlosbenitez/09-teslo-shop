import { Routes } from '@angular/router';
import { NotAuthinticatedGuard } from './auth/guards/not-authenticated-guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes'),
    //TODO guards
    canMatch: [NotAuthinticatedGuard
    //   , () => {
    //   console.log('hola Mundo')
    //   return true
    // }
  ]
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin-dashbord/admin-dashboard.routes')
  },

  {
    path: '',
    loadChildren: () => import('./store-front/store-front.routes')
  }
];
