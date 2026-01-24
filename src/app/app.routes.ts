import { Routes } from '@angular/router';
import { FailedComponent } from './failed/failed.component';
import { HomeComponent } from './home/home.component';
import { ProfileComponent } from './profile/profile.component';
import { MsalGuard } from '@azure/msal-angular';
import { MasterpageComponent } from './layouts/masterpage/masterpage.component';

export const routes: Routes = [
  // {
  //   path: 'profile',
  //   component: ProfileComponent,
  //   canActivate: [MsalGuard],
  // },
  { path: 'login-failed', component: FailedComponent },
  {
    path: '',
    component: MasterpageComponent,
    children: [
      { path: '', pathMatch:'full', redirectTo:'dashboard'},
      { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'profile', component: ProfileComponent, canActivate: [MsalGuard] },
      { path: 'lineas', loadComponent: () => import('./pages/lineas/lineas/lineas.component').then(m => m.LineasComponent), canActivate: [MsalGuard] },
      { path: 'buses', loadComponent: () => import('./pages/buses/buses/buses.component').then(m => m.BusesComponent) }
    ]
  },
  // {
  //   path: 'login-failed',
  //   component: FailedComponent,
  // },
];
