import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
export interface UserSummary {
  userId: number;
  name: string;
  email: string;
  role: string; // Admin|Customer|Officer
  status: string; // e.g., Approved/Pending/Rejected
}

export interface BackgroundVerification {
  id: number;
  userId: number;
  status: string;
  notes?: string;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly base = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  // GET https://localhost:7271/api/User/users/role
  getUsersByRole(): Observable<UserSummary[]> {
    return this.http.get<UserSummary[]>(`${this.base}/User/users/role`);
  }

  // POST https://localhost:7271/api/User/users/approve/userid
  approveUser(userId: number): Observable<void> {
    return this.http.post<void>(`${this.base}/User/users/approve/${userId}`, {});
  }

  // POST https://localhost:7271/api/User/users/reject/userid
  rejectUser(userId: number): Observable<void> {
    return this.http.post<void>(`${this.base}/User/users/reject/${userId}`, {});
  }

  // POST https://localhost:7271/api/User/assign-background-verification
  assignBackgroundVerification(payload: { userId: number; officerId: number }): Observable<void> {
    return this.http.post<void>(`${this.base}/User/assign-background-verification`, payload);
  }

  // POST https://localhost:7271/api/User/assign-loan-verification
  assignLoanVerification(payload: { userId: number; officerId: number }): Observable<void> {
    return this.http.post<void>(`${this.base}/User/assign-loan-verification`, payload);
  }

  // GET https://localhost:7271/api/User/background-verifications
  listBackgroundVerifications(): Observable<BackgroundVerification[]> {
    return this.http.get<BackgroundVerification[]>(`${this.base}/User/background-verifications`);
  }

  // GET https://localhost:7271/api/User/background-verifications/{id}
  getBackgroundVerification(id: number): Observable<BackgroundVerification> {
    return this.http.get<BackgroundVerification>(`${this.base}/User/background-verifications/${id}`);
  }
}
