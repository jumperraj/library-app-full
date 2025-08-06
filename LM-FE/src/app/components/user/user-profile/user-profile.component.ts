import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent implements OnInit{
  currentUser : User;
    constructor(public authService: AuthService, private router: Router) {}
  ngOnInit(): void {
    this.currentUser = this.authService.currentUser;
  }

  updateProfile() {
    this.authService.updateUser(this.currentUser)
    alert('Profile updated!');
  }
  updateEmail(event){
    console.log(event);
    this.currentUser.email=event.target.value;
    // if(this.currentUser.profile.email){
    //   this.currentUser
    // }
  }
}
