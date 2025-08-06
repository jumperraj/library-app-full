import { Injectable } from "@angular/core";
import { Book } from "../models/book.model";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class BookService {
  books: Book[] = [
  {
    id: 1722776074563,
    title: 'Crime and Punishment',
    author: 'Fyodor Dostoevsky',
    quantity: 5,
    category: 'Classic Literature'
  },
  {
    id: 1722776074564,
    title: 'The Brothers Karamazov',
    author: 'Fyodor Dostoevsky',
    quantity: 3,
    category: 'Classic Literature'
  },
  {
    id: 1722776074565,
    title: 'The Idiot',
    author: 'Fyodor Dostoevsky',
    quantity: 4,
    category: 'Classic Literature'
  },
  {
    id: 1722776074566,
    title: 'Murder on the Orient Express',
    author: 'Agatha Christie',
    quantity: 6,
    category: 'Mystery'
  }
];

  private baseUrl = 'http://localhost:3000'; // Your backend URL

  constructor(private http: HttpClient) { }
  addAsyncBooks(book : Book) { 
    return this.http.post<Book>(`${this.baseUrl}/books`,book);
  }
  addBook(book: Book) {
    this.books.push(book);
  }

  editBook(bookId: number, updated: Book) {
    const index = this.books.findIndex(book => book.id === bookId);
    if (index !== -1) {
      this.books[index] = updated;
    }
  }
  getAysncBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.baseUrl}/books`);

    // return this.books;
  }
  getBooks(): Book[] {
    // return this.http.get<Book[]>(`${this.baseUrl}/books`);

    return this.books;
  }
}