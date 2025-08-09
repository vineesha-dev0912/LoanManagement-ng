import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AssignedLoansComponent } from './assigned-loans/assigned-loans.component';
import { UpdateVerificationComponent } from './update-verification/update-verification.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'assigned-loans', component: AssignedLoansComponent },
  { path: 'update-verification', component: UpdateVerificationComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficerRoutingModule { }
