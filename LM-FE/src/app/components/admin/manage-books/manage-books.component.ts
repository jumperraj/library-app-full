import { Component, OnInit } from '@angular/core';
import { BookService } from '../../../services/book.service';
import { Book } from '../../../models/book.model';
declare var bootstrap: any; 
@Component({
  selector: 'app-manage-books',
  templateUrl: './manage-books.component.html',
  styleUrl: './manage-books.component.css'
})
export class ManageBooksComponent implements OnInit{
   books: Book[];
  constructor(public bookService : BookService) {}
  ngOnInit(): void {
  //    this.bookService.getAysncBooks().subscribe(data => {
  //   this.books = data;
    // });
    this.bookService.getAysncBooks();
    this.bookService.bookS$.subscribe((books) => {
      this.books = books;
    });
  }
  
  newBook : Book ={};
  addBook(){
          this.newBook = { id: this.books.length,title: '', author: '', category: '', quantity: null };
      const modalEl = document.getElementById('addBookModal');
      const modal = new bootstrap.Modal(modalEl);
         modal.show();
  }
  submitBook() { 
    // this.bookService.addBook(this.newBook );
    this.bookService.addAsyncBooks(this.newBook).subscribe({
      next: (Response) => {
        console.log("Book added successfully " + Response.id);
        this.newBook = { id: this.books.length, title: '', author: '', category: '', quantity: null };
        
      },
      error: (err) => {
        console.log('Faled to add book' + err);
      }
    });
      // modal.hide();
      // this.books = this.bookService.getBooks();
  }

  deleteBook(book: any) {
    this.bookService.deleteAsyncBook(book).subscribe({
      next: (res) => { 
        console.log('book deleted Sucessfully');
      },
      error: (err) => { 
        console.log('fatal error in deleting the book'+err);
      }
    })
    // alert(`Deleting book: ${book.title}`);
  }
}
