import { ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { combineLatest } from 'rxjs';
import { BookApiService } from './book-api.service';
import { Book, ReadingStatus } from './book.model';
import { AddBookFormComponent } from './add-book-form.component';
import { BookListComponent } from './book-list.component';
import { RatingEditorComponent } from './rating-editor.component';
import { StatusEditorComponent } from './status-editor.component';

type PageView = 'list' | 'add' | 'status' | 'rating';

@Component({
  selector: 'app-book-list-page',
  standalone: true,
  imports: [RouterLink, BookListComponent, AddBookFormComponent, StatusEditorComponent, RatingEditorComponent],
  template: `
    <section class="page-heading" aria-labelledby="page-title">
      <div>
        <p class="eyebrow">YOUR PERSONAL LIBRARY</p>
        <h1 id="page-title">Books for every chapter.</h1>
        <p class="page-intro">Keep the stories you want to read, are reading, and have finished in one place.</p>
      </div>
      @if (view === 'list') {
        <a class="button button-primary add-book-link" routerLink="/books/new">Add a book</a>
      } @else {
        <a class="button button-secondary" routerLink="/books">Back to your list</a>
      }
    </section>

    @if (notice) {
      <p class="notice" role="status" aria-live="polite">{{ notice }}</p>
    }

    @if (view === 'add') {
      <app-add-book-form (saved)="completeAction('Book added to your list.')" />
    } @else if (view === 'status') {
      @if (selectedBook; as book) {
        <app-status-editor [book]="book" (saved)="completeAction('Reading status updated.')" />
      } @else if (!loading) {
        <section class="panel"><p role="alert">That book could not be found in your list.</p>
          <a routerLink="/books">Return to your list</a></section>
      }
    } @else if (view === 'rating') {
      @if (selectedBook; as book) {
        @if (book.status === 'FINISHED') {
          <app-rating-editor [book]="book" (saved)="completeAction('Rating saved.')" />
        } @else {
          <section class="panel refusal" role="status">
            <h2>Finish the book before rating it.</h2>
            <p>Ratings are available for books with Finished status.</p>
            <a class="button button-secondary" [routerLink]="['/books', book.id, 'status']">Change status</a>
          </section>
        }
      } @else if (!loading) {
        <section class="panel"><p role="alert">That book could not be found in your list.</p>
          <a routerLink="/books">Return to your list</a></section>
      }
    } @else {
      @if (loading) {
        <section class="panel loading" role="status" aria-live="polite">Loading your books…</section>
      } @else if (loadError) {
        <section class="panel error-panel" role="alert">
          <h2>Your list could not be loaded.</h2>
          <p>{{ loadError }}</p>
          <button class="button button-secondary" type="button" (click)="loadBooks()">Try again</button>
        </section>
      } @else if (books.length === 0) {
        <section class="panel empty-state">
          <span class="empty-art" aria-hidden="true">✦</span>
          <h2>Your next favorite is waiting.</h2>
          <p>Your list is empty for now. Add a book to give it a home.</p>
          <a class="button button-primary" routerLink="/books/new">Add your first book</a>
        </section>
      } @else {
        <section class="list-section" aria-labelledby="list-title">
          <div class="section-heading">
            <div><p class="eyebrow">THE COLLECTION</p><h2 id="list-title">Your reading list</h2></div>
            <span class="count-pill">{{ books.length }} {{ books.length === 1 ? 'book' : 'books' }}</span>
          </div>
          <app-book-list [books]="books" (editStatus)="openStatus($event)" (editRating)="openRating($event)" />
        </section>
      }
    }
  `
})
export class BookListPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(BookApiService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly changeDetector = inject(ChangeDetectorRef);

  view: PageView = 'list';
  bookId: string | null = null;
  books: Book[] = [];
  loading = true;
  loadError = '';
  notice = '';

  ngOnInit(): void {
    combineLatest([this.route.data, this.route.paramMap])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([data, params]) => {
        this.view = (data['view'] as PageView | undefined) ?? 'list';
        this.bookId = params.get('bookId');
        this.loadBooks();
      });
  }

  get selectedBook(): Book | null {
    return this.books.find(book => book.id === this.bookId) ?? null;
  }

  loadBooks(): void {
    this.loading = true;
    this.loadError = '';
    this.api.list().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: response => {
        this.books = response.books;
        this.loading = false;
        this.changeDetector.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.loadError = 'Check your connection and try loading your list again.';
        this.changeDetector.detectChanges();
      }
    });
  }

  openStatus(book: Book): void {
    void this.router.navigate(['/books', book.id, 'status']);
  }

  openRating(book: Book): void {
    void this.router.navigate(['/books', book.id, 'rating']);
  }

  completeAction(message: string): void {
    this.notice = message;
    void this.router.navigateByUrl('/books');
  }
}
