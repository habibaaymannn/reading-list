import { Routes } from '@angular/router';
import { BookListPageComponent } from './books/book-list-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'books' },
  { path: 'books', component: BookListPageComponent, data: { view: 'list' } },
  { path: 'books/new', component: BookListPageComponent, data: { view: 'add' } },
  { path: 'books/:bookId/status', component: BookListPageComponent, data: { view: 'status' } },
  { path: 'books/:bookId/rating', component: BookListPageComponent, data: { view: 'rating' } },
  { path: '**', redirectTo: 'books' }
];
