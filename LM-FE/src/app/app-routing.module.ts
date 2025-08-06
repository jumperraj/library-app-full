import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { AdminDashboardComponent } from './components/admin/admin-dashboard/admin-dashboard.component';
import { ManageBooksComponent } from './components/admin/manage-books/manage-books.component';
import { ViewUsersComponent } from './components/admin/view-users/view-users.component';
import { TransactionsComponent } from './components/admin/transactions/transactions.component';
import { AdminProfileComponent } from './components/admin/admin-profile/admin-profile.component';
import { UserDashboardComponent } from './components/user/user-dashboard/user-dashboard.component';
import { BorrowBooksComponent } from './components/user/borrow-books/borrow-books.component';
import { BorrowedBooksComponent } from './components/user/borrowed-books/borrowed-books.component';
import { UserProfileComponent } from './components/user/user-profile/user-profile.component';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'admin',
    component: AdminDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
    children: [
      { path: 'books', component: ManageBooksComponent },
      { path: 'users', component: ViewUsersComponent },
      { path: 'transactions', component: TransactionsComponent },
      { path: 'profile', component: AdminProfileComponent },
    ]
  },
  {
    path: 'user',
    component: UserDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'user' },
    children: [
      { path: 'books', component: BorrowBooksComponent },
      { path: 'borrowed', component: BorrowedBooksComponent },
      { path: 'profile', component: UserProfileComponent },
    ]
  },
  { path: '', redirectTo: '/register', pathMatch: 'full' },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
