import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { Book } from '../../../models/book.model';
declare var bootstrap: any; 
@Component({
  selector: 'app-view-users',
  templateUrl: './view-users.component.html',
  styleUrl: './view-users.component.css'
})
export class ViewUsersComponent {
  constructor(public authService: AuthService) {}
  users = this.authService.getAllUsers();
  selectedUserBooks: Book[] = [];

  viewBooks(user: any): void {
    this.selectedUserBooks = user.borrowedBooks || [];
    const modalEl = document.getElementById('borrowedBooksModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
  deleteUser(user: any) {
    this.authService.removeUser(user);
    this.users=this.authService.getAllUsers();

  }
}
