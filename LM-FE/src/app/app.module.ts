// src/app/app.module.ts

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

// Auth Components
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';

// Admin Components
import { AdminDashboardComponent } from './components/admin/admin-dashboard/admin-dashboard.component';
import { ManageBooksComponent } from './components/admin/manage-books/manage-books.component';
import { ViewUsersComponent } from './components/admin/view-users/view-users.component';
import { TransactionsComponent } from './components/admin/transactions/transactions.component';
import { AdminProfileComponent } from './components/admin/admin-profile/admin-profile.component'; 

// User Components
import { UserDashboardComponent } from './components/user/user-dashboard/user-dashboard.component';
import { BorrowBooksComponent } from './components/user/borrow-books/borrow-books.component';
import { BorrowedBooksComponent } from './components/user/borrowed-books/borrowed-books.component';
import { UserProfileComponent } from './components/user/user-profile/user-profile.component';

// Services
import { AuthService } from './services/auth.service';
import { BookService } from './services/book.service';
import { UserService } from './services/user.service';

// Guards
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,

    // Admin
    AdminDashboardComponent,
    ManageBooksComponent,
    ViewUsersComponent,
    TransactionsComponent,
    AdminProfileComponent,

    // User
    UserDashboardComponent,
    BorrowBooksComponent,
    BorrowedBooksComponent,
    UserProfileComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    RouterModule,
    HttpClientModule,
  ],
  providers: [
    AuthService,
    BookService,
    UserService,
    AuthGuard,
    RoleGuard
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
