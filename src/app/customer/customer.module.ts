import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ApplyLoanComponent } from './apply-loan/apply-loan.component';
import { LoanListComponent } from './loan-list/loan-list.component';
import { FeedbackComponent } from './feedback/feedback.component';


@NgModule({
  declarations: [
    DashboardComponent,
    ApplyLoanComponent,
    LoanListComponent,
    FeedbackComponent
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule
  ]
})
export class CustomerModule { }
