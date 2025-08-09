import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficerRoutingModule } from './officer-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AssignedLoansComponent } from './assigned-loans/assigned-loans.component';
import { UpdateVerificationComponent } from './update-verification/update-verification.component';


@NgModule({
  declarations: [
    DashboardComponent,
    AssignedLoansComponent,
    UpdateVerificationComponent
  ],
  imports: [
    CommonModule,
    OfficerRoutingModule
  ]
})
export class OfficerModule { }
