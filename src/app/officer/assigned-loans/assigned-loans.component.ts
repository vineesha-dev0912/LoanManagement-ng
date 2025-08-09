import { Component, OnInit } from '@angular/core';
import { OfficerService } from '../services/officer.service';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-assigned-loans',
  templateUrl: './assigned-loans.component.html',
  styleUrls: ['./assigned-loans.component.scss']
})
export class AssignedLoansComponent implements OnInit {
  loans: any[] = [];
  loading = false;

  constructor(private officerService: OfficerService, private auth: AuthService) { }

  ngOnInit(): void {
    const user = this.auth.getUser();
    if (!user) return;
    this.loading = true;
    this.officerService.getAssignedLoans(Number(user.id)).subscribe({
      next: loans => { this.loans = loans; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

}
