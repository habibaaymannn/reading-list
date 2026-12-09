import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Book, statusLabel } from './book.model';

@Component({
  selector: 'app-book-list-item',
  standalone: true,
  template: `
    <article class="book-card">
      <div class="book-card-top">
        <span class="book-glyph" aria-hidden="true">▤</span>
        <span class="status-pill" [class.status-finished]="book.status === 'FINISHED'"
          [class.status-reading]="book.status === 'READING'">{{ statusLabel(book.status) }}</span>
      </div>
      <h3>{{ book.title }}</h3>
      <p class="book-author">{{ book.author }}</p>
      <p class="book-rating" aria-label="Book rating">
        @if (book.status === 'FINISHED' && book.rating !== null) {
          <span aria-hidden="true">{{ stars(book.rating) }}</span><span>{{ book.rating }} / 5</span>
        } @else if (book.status === 'FINISHED') {
          <span class="muted">Not rated yet</span>
        } @else {
          <span class="muted">Rating appears when finished</span>
        }
      </p>
      <div class="card-actions">
        <button class="button button-small button-secondary" type="button" (click)="editStatus.emit()">
          Change status
        </button>
        @if (book.status === 'FINISHED') {
          <button class="button button-small button-quiet" type="button" (click)="editRating.emit()">
            {{ book.rating === null ? 'Add rating' : 'Edit rating' }}
          </button>
        }
      </div>
    </article>
  `
})
export class BookListItemComponent {
  @Input({ required: true }) book!: Book;
  @Output() editStatus = new EventEmitter<void>();
  @Output() editRating = new EventEmitter<void>();

  readonly statusLabel = statusLabel;

  stars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
