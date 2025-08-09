import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanLoad, Route, Router, RouterStateSnapshot, UrlSegment, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService, UserRole } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate, CanLoad {
  constructor(private auth: AuthService, private router: Router) {}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const roles = (route.data?.['roles'] as UserRole[] | undefined) ?? [];
    if (this.auth.isAuthenticated() && (roles.length === 0 || this.auth.hasRole(roles))) {
      return true;
    }
    return this.router.parseUrl('/auth/login');
  }
  canLoad(
    route: Route,
    segments: UrlSegment[]): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const roles = (route.data?.['roles'] as UserRole[] | undefined) ?? [];
    if (this.auth.isAuthenticated() && (roles.length === 0 || this.auth.hasRole(roles))) {
      return true;
    }
    return this.router.parseUrl('/auth/login');
  }
}
