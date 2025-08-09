import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../services/customer.service';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-loan-list',
  templateUrl: './loan-list.component.html',
  styleUrls: ['./loan-list.component.scss']
})
export class LoanListComponent implements OnInit {
  loans: any[] = [];
  loading = false;

  constructor(private customerService: CustomerService, private auth: AuthService) { }

  ngOnInit(): void {
    const user = this.auth.getUser();
    if (!user) return;
    this.loading = true;
    this.customerService.getLoansByCustomer(Number(user.id)).subscribe({
      next: loans => { this.loans = loans; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

}
