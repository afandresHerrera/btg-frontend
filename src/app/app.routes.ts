import { Routes } from '@angular/router';
import { LayoutComponent } from './features/layout/layout.component';
import { FondosListComponent } from './features/fondos/fondos-list/fondos-list.component';
import { HistorialListComponent } from './features/historial/historial-list/historial-list.component';
import { NotificacionSelectorComponent } from './features/notificaciones/notificacion-selector/notificacion-selector.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'funds', pathMatch: 'full' },
      { path: 'funds', component: FondosListComponent },
      { path: 'transactions', component: HistorialListComponent },
      { path: 'notifications', component: NotificacionSelectorComponent },
      {
        path: 'account',
        loadComponent: () =>
          import('./features/account/account.component').then(m => m.AccountComponent)
      }
    ]
  }
];
