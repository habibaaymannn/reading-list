import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Book } from './book.model';
import { BookListItemComponent } from './book-list-item.component';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [BookListItemComponent],
  template: `
    <ul class="book-grid" aria-label="Books in your reading list">
      @for (book of books; track book.id) {
        <li><app-book-list-item [book]="book" (editStatus)="editStatus.emit(book)"
          (editRating)="editRating.emit(book)" /></li>
      }
    </ul>
  `
})
export class BookListComponent {
  @Input({ required: true }) books: Book[] = [];
  @Output() editStatus = new EventEmitter<Book>();
  @Output() editRating = new EventEmitter<Book>();
}
