import { Injectable } from "@angular/core";
import { User } from "../models/user.model";
import { BookService } from "./book.service";
import { Book } from "../models/book.model";
import { Transaction } from "../models/transaction.model";

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser: User | null = null;
  users: User[] = [];
  transactions: Transaction[] = [];
  borrowedBooksMap = new Map<number, number>();


    constructor(public bookService : BookService) {}
  login(username: string, password: string): boolean {
    
     this.users = this.getAllUsers()
    const user = this.users.find(u => u.username === username && u.password === password);
    if (user) {
      this.currentUser = user;
      return true;
    }
    return false;
  }

  register(username , password ,role): boolean {
    const users = this.getAllUsers();
    if(users.length>0){

      if (users.find(u => u.username === username)) {
        return false; 
      }
    }
    let user : User ={};
      user.id= users.length;
    user.username =username ;
    user.password=password;
    user.role = role;
    user.borrowedBooks =[];
    users.push(user);
    if (typeof window !== 'undefined') {
    localStorage.setItem('users', JSON.stringify(users));
  }
      
    return true;
  }
  addBorrowedBook(book){
    this.currentUser.borrowedBooks.push(book)
    // const existing = this.borrowedBooksMap.get(book.id) || 0;
    // this.borrowedBooksMap.set(book.id, existing + 1);
    // console.log('Borrowed:', Array.from(this.borrowedBooksMap.entries()));
  }
  // updateBorrowedBooks(){
  //   const books = this.bookService.getBooks();
  //   let book : Book;
  //   Array.from(this.borrowedBooksMap.entries()).map(o=>{
  //     book = books[o[0]];
  //     book.quantity = o[1];
  //     this.currentUser.borrowedBooks.push(book);
  //   })
  // }
  getTransaction(){
        let transactions 
      transactions = localStorage.getItem('transaction');
  return transactions ? JSON.parse(transactions) : [];
  }
  addTransaction(books : Book[]){
    this.transactions=this.getTransaction();
    this.transactions.push({ id: Date.now(),userId: this.currentUser.id,books: books,date: new Date() });
    localStorage.setItem('transaction', JSON.stringify(this.transactions));
  }
  logout(): void {
    this.updateUser(this.currentUser);
    this.currentUser = null;
  }

  isAuthenticated(): boolean {
    return !!this.currentUser;
  }
  getAllUsers(): any[] {
    let users
      users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
  }
  updateUser(user_1){
    const user = this.users.find(u => {if(u.id === user_1.id){
      u.username=user_1.username;
      u.email=user_1.email
      u.borrowedBooks=user_1.borrowedBooks;
    }});
    if (typeof window !== 'undefined') {
    localStorage.setItem('users', JSON.stringify(this.users));
  }
  }
  addUserTransaction(){

  }
  removeUser(userToRemove: any) {
 
  this.users = this.users.filter(user => user.id !== userToRemove.id);


  if (typeof window !== 'undefined') {
    localStorage.setItem('users', JSON.stringify(this.users));
  }
}
cleanLocalStorage(){
  localStorage.clear();
}


}