import { Component } from '@angular/core';
import { AuthService, AuthUser } from '../../shared/services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
  user: AuthUser | null;
  constructor(private auth: AuthService) {
    this.user = this.auth.getUser();
  }
}
