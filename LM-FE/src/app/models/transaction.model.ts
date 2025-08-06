import { Book } from "./book.model";

export interface Transaction {
  id: number;
  userId: number;
  books: Book[];
  date: Date;
}