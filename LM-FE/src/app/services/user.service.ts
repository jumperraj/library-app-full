import { Injectable } from "@angular/core";
import { Book } from "../models/book.model";
import { Transaction } from "../models/transaction.model";
import { User } from "../models/user.model";
import { BookService } from "./book.service";

@Injectable({ providedIn: 'root' })
export class UserService {
  users: User[] = [];
  transactions: Transaction[] = [];

  // borrowBook(userId: number, bookId: number) {
  //   const user = this.users.find(u => u.id === userId);
  //   const book = this.books.find(b => b.id === bookId);
  //   if (user && book && book.quantity > 0) {
  //     user.borrowedBooks = user.borrowedBooks || [];
  //     if (user.borrowedBooks.length >= 5) return; 
  //     book.quantity--;
  //     user.borrowedBooks.push(book);
  //     this.transactions.push({ id: Date.now(), userId, bookId, date: new Date() });
  //   }
  // }

  // returnBook(userId: number, bookId: number) {
  //   const user = this.users.find(u => u.id === userId);
  //   const book = this.books.find(b => b.id === bookId);
  //   if (user && book && user.borrowedBooks) {
  //     user.borrowedBooks = user.borrowedBooks.filter(b => b.id !== bookId);
  //     book.quantity++;
  //     this.transactions.push({ id: Date.now(), userId, bookId, date: new Date() });
  //   }
  // }

  getUserTransactions(userId: number): Transaction[] {
    return this.transactions.filter(t => t.userId === userId);
  }

  getAllUsers(): User[] {
    return this.users;
  }

  constructor(private bookService: BookService) {}

  // private get books(): Book[] {
  //   return this.bookService.getBooks();
  // }
}