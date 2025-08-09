import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private readonly base = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  // GET /api/Customer/loans/{id}
  getLoansByCustomer(customerId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/Customer/loans/${customerId}`);
  }

  // GET /api/Customer/loans
  getAllLoans(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/Customer/loans`);
    }

  // GET /api/Customer/help
  getHelp(): Observable<string> {
    return this.http.get(`${this.base}/Customer/help`, { responseType: 'text' });
  }

  // POST /api/Customer/feedback
  submitFeedback(payload: { customerId: number; message: string; rating?: number }): Observable<void> {
    return this.http.post<void>(`${this.base}/Customer/feedback`, payload);
  }
}
