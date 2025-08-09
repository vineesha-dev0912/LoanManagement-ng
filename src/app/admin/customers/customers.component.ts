import { Component, OnInit } from '@angular/core';
import { AdminService, UserSummary } from '../services/admin.service';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.scss']
})
export class CustomersComponent implements OnInit {
  customers: UserSummary[] = [];
  loading = false;

  constructor(private admin: AdminService) { }

  ngOnInit(): void {
    this.loading = true;
    this.admin.getUsersByRole().subscribe({
      next: users => {
        this.customers = users.filter(u => u.role?.toLowerCase() === 'customer');
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  approve(c: UserSummary): void {
    this.admin.approveUser(c.userId).subscribe(() => (c.status = 'Approved'));
  }

  reject(c: UserSummary): void {
    this.admin.rejectUser(c.userId).subscribe(() => (c.status = 'Rejected'));
  }

}
