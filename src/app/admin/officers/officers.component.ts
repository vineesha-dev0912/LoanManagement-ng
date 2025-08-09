import { Component, OnInit } from '@angular/core';
import { AdminService, UserSummary } from '../services/admin.service';

@Component({
  selector: 'app-officers',
  templateUrl: './officers.component.html',
  styleUrls: ['./officers.component.scss']
})
export class OfficersComponent implements OnInit {
  officers: UserSummary[] = [];
  loading = false;

  constructor(private admin: AdminService) { }

  ngOnInit(): void {
    this.loading = true;
    this.admin.getUsersByRole().subscribe({
      next: users => {
        this.officers = users.filter(u => u.role?.toLowerCase() === 'officer');
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

}
