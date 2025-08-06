import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  username : string ;
  password : string ;
  role : string = "user";
  submitted: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  register(form : any) {
    this.submitted=true;
    if (form.valid) {
      this.authService.register(this.username,this.password,this.role);
      this.router.navigate(['/login']);
    }
  }
}