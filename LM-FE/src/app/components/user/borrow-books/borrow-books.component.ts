import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { BookService } from '../../../services/book.service';
import { AuthService } from '../../../services/auth.service';
import { Book } from '../../../models/book.model';
import { Toast } from 'bootstrap';

@Component({
  selector: 'app-borrow-books',
  templateUrl: './borrow-books.component.html',
  styleUrl: './borrow-books.component.css'
})
export class BorrowBooksComponent implements OnInit {
  @ViewChild('borrowToast', { static: true }) borrowToastRef!: ElementRef;
  borrowedBooks: Book[] = [];
  books: Book[];
  constructor(public bookService: BookService, public authService: AuthService) {

    }
  ngOnInit(): void {
    // throw new Error('Method not implemented.');
        this.bookService.getAysncBooks();
    this.bookService.bookS$.subscribe((books) => {
      this.books = books;
    });
  }
  // books = this.bookService.getBooks();
  
  borrow(book: any) {
    // const index = this.borrowedBooks.findIndex(book => book.id === book.id);
    // if (index !== -1) {
    //   this.borrowedBooks[index].quantity++;
    // }
    this.borrowedBooks.push(book);
   
   

    // this.authService.currentUser.borrowedBooks.push(this.borrowedBooks);

  }
  transaction() {
    this.borrowedBooks.map(book =>{
     book.quantity--;
    this.bookService.editBook(book.id,book);
    const today = new Date();
    const returnDate = new Date();
    returnDate.setDate(today.getDate() + 14);
    book.date=today;
    book.returnDate = returnDate;
    this.authService.addBorrowedBook(book)
    });
    
    console.log("Transaction initiated with borrowed books:", this.borrowedBooks);
    this
     const toastEl = this.borrowToastRef.nativeElement;
    const toast = new Toast(toastEl);
    toast.show();
    this.authService.addTransaction(this.borrowedBooks);
    this.borrowedBooks=[];
}

}
