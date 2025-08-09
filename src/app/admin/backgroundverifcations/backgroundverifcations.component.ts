import { Component, OnInit } from '@angular/core';
import { AdminService, BackgroundVerification } from '../services/admin.service';

@Component({
  selector: 'app-backgroundverifcations',
  templateUrl: './backgroundverifcations.component.html',
  styleUrls: ['./backgroundverifcations.component.scss']
})
export class BackgroundverifcationsComponent implements OnInit {
  verifications: BackgroundVerification[] = [];
  loading = false;

  constructor(private admin: AdminService) { }

  ngOnInit(): void {
    this.loading = true;
    this.admin.listBackgroundVerifications().subscribe({
      next: list => { this.verifications = list; this.loading = false; },
      error: () => (this.loading = false)
    });
  }

}
