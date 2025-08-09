import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ApplyLoanComponent } from './apply-loan/apply-loan.component';
import { LoanListComponent } from './loan-list/loan-list.component';
import { FeedbackComponent } from './feedback/feedback.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'apply-loan', component: ApplyLoanComponent },
  { path: 'loan-list', component: LoanListComponent },
  { path: 'feedback', component: FeedbackComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
