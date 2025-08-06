import { Component, OnInit } from '@angular/core';
import { Book } from '../../../models/book.model';
import { AuthService } from '../../../services/auth.service';
import { Transaction } from '../../../models/transaction.model';
declare var bootstrap: any;
@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.css'
})
export class TransactionsComponent implements OnInit{
  constructor(public authService: AuthService) {}
  transactions  : Transaction[];
  ngOnInit(): void {
    this.transactions = this.authService.getTransaction();
  }
  
  selectedUserBooks: Book[];
    viewBooks(books : Book[]): void {
    this.selectedUserBooks = books || [];
    const modalEl = document.getElementById('borrowedBooksModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}
