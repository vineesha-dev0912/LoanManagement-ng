import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CustomersComponent } from './customers/customers.component';
import { OfficersComponent } from './officers/officers.component';
import { LoanRequestsComponent } from './loan-requests/loan-requests.component';
import { BackgroundverifcationsComponent } from './backgroundverifcations/backgroundverifcations.component';
import { LoanVerificationsComponent } from './loan-verifications/loan-verifications.component';
import { FeedbackquestionsComponent } from './feedbackquestions/feedbackquestions.component';
import { FeedbackViewComponent } from './feedback-view/feedback-view.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'customers', component: CustomersComponent },
  { path: 'officers', component: OfficersComponent },
  { path: 'loan-requests', component: LoanRequestsComponent },
  { path: 'backgroundverifcations', component: BackgroundverifcationsComponent },
  { path: 'loan-verifications', component: LoanVerificationsComponent },
  { path: 'feedbackquestions', component: FeedbackquestionsComponent },
  { path: 'feedback-view', component: FeedbackViewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
