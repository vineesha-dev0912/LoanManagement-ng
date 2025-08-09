import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CustomersComponent } from './customers/customers.component';
import { OfficersComponent } from './officers/officers.component';
import { LoanRequestsComponent } from './loan-requests/loan-requests.component';
import { BackgroundverifcationsComponent } from './backgroundverifcations/backgroundverifcations.component';
import { LoanVerificationsComponent } from './loan-verifications/loan-verifications.component';
import { FeedbackquestionsComponent } from './feedbackquestions/feedbackquestions.component';
import { FeedbackViewComponent } from './feedback-view/feedback-view.component';


@NgModule({
  declarations: [
    DashboardComponent,
    CustomersComponent,
    OfficersComponent,
    LoanRequestsComponent,
    BackgroundverifcationsComponent,
    LoanVerificationsComponent,
    FeedbackquestionsComponent,
    FeedbackViewComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
