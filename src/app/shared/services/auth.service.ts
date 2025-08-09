import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
export type UserRole = 'admin' | 'customer' | 'officer';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  token?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly storageKey = 'lms_auth_user';

  constructor(private router: Router, private http: HttpClient) {}

  isAuthenticated(): boolean {
    return !!this.getUser();
  }

  getUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  }

  hasRole(expectedRoles: UserRole | UserRole[]): boolean {
    const user = this.getUser();
    if (!user) return false;
    const roles = Array.isArray(expectedRoles) ? expectedRoles : [expectedRoles];
    return roles.includes(user.role);
  }

  loginWithBackend(email: string, password: string): Observable<AuthUser> {
    const url = `${environment.apiBaseUrl}/Login/${encodeURIComponent(email)}/${encodeURIComponent(password)}`;
    return this.http.get<LoginResponse>(url).pipe(
      map(res => ({ id: String(res.userId), email: res.email, role: normalizeRole(res.role), token: res.token } as AuthUser)),
      tap(user => localStorage.setItem(this.storageKey, JSON.stringify(user)))
    );
  }

  logout(redirectTo: string = '/auth/login'): void {
    localStorage.removeItem(this.storageKey);
    this.router.navigateByUrl(redirectTo);
  }

  getToken(): string | null {
    const user = this.getUser();
    return user?.token ?? null;
  }
}

interface LoginResponse {
  $id: string;
  userId: number;
  name: string;
  email: string;
  role: string; // Admin | Customer | Officer
  status: string;
  token: string;
}

function normalizeRole(role: string): UserRole {
  const r = role.toLowerCase();
  if (r === 'admin' || r === 'customer' || r === 'officer') return r as UserRole;
  return 'customer';
}
