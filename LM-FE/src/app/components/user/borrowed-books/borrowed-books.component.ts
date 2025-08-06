import { AfterViewInit, Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { Book } from '../../../models/book.model';

@Component({
  selector: 'app-borrowed-books',
  templateUrl: './borrowed-books.component.html',
  styleUrl: './borrowed-books.component.css'
})
export class BorrowedBooksComponent implements AfterViewInit{
  borrowedBooks : Book[] =[];
  constructor(public authService: AuthService){}
  ngAfterViewInit(): void {
   this.borrowedBooks = this.authService.currentUser.borrowedBooks;
  }

 
  overDue(book): boolean {
  const today = new Date();
  const returnDate = new Date(book.returnDate);  

  return today > returnDate;
}
}
