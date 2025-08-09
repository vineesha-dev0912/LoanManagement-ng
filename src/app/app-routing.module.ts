import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoleGuard } from './shared/guards/role.guard';

const routes: Routes = [
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
    canLoad: [RoleGuard],
    canActivate: [RoleGuard],
    data: { roles: ['admin'] }
  },
  {
    path: 'customer',
    loadChildren: () => import('./customer/customer.module').then(m => m.CustomerModule),
    canLoad: [RoleGuard],
    canActivate: [RoleGuard],
    data: { roles: ['customer'] }
  },
  {
    path: 'officer',
    loadChildren: () => import('./officer/officer.module').then(m => m.OfficerModule),
    canLoad: [RoleGuard],
    canActivate: [RoleGuard],
    data: { roles: ['officer'] }
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
