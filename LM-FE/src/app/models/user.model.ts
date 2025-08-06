import { Book } from "./book.model";
import { Transaction } from "./transaction.model";

export interface User {
  id?: number;
  username?: string;
  password?: string;
  role?: string;
  borrowedBooks?: Book[];
    name?: string;
    email?: string;
  transactions? : Transaction[];
}