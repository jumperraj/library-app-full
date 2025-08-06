import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent {
  constructor(public authService: AuthService, private router: Router) {}

  goTo(path: string) {
    this.router.navigate([`/user/${path}`]);
  }

  logout() {
    this.authService.logout();
    // this.authService.cleanLocalStorage();
    this.router.navigate(['/login']);
  }
}
