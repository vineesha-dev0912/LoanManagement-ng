import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OfficerService {
  private readonly base = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  // GET /api/LoanOfficer/assigned-loans/{officerid}
  getAssignedLoans(officerId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/LoanOfficer/assigned-loans/${officerId}`);
  }

  // GET /api/LoanOfficer/loan-verifications
  getLoanVerifications(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/LoanOfficer/loan-verifications`);
  }

  // GET /api/LoanOfficer/help
  getHelp(): Observable<string> {
    return this.http.get(`${this.base}/LoanOfficer/help`, { responseType: 'text' });
  }
}
