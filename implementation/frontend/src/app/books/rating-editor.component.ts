import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookApiService } from './book-api.service';
import { Book } from './book.model';

@Component({
  selector: 'app-rating-editor',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="panel editor-panel" aria-labelledby="rating-title">
      <p class="eyebrow">A FINISHING TOUCH</p>
      <h2 id="rating-title">Rate this finished book</h2>
      <p class="editor-intro"><strong>{{ book.title }}</strong> by {{ book.author }}</p>
      <form (ngSubmit)="submit()" novalidate>
        <fieldset class="rating-fieldset">
          <legend>Your rating</legend>
          <div class="rating-options">
            @for (value of choices; track value) {
              <label class="rating-choice" [class.selected]="rating === value">
                <input type="radio" name="rating" [value]="value" [(ngModel)]="rating">
                <span>{{ value }}<span aria-hidden="true">★</span></span>
              </label>
            }
          </div>
        </fieldset>
        @if (ratingError) { <p class="field-error" role="alert">{{ ratingError }}</p> }
        @if (requestError) { <p class="field-error" role="alert">{{ requestError }}</p> }
        <div class="form-actions">
          <button class="button button-primary" type="submit" [disabled]="saving || rating === null">
            {{ saving ? 'Saving…' : 'Save rating' }}
          </button>
          @if (book.rating !== null) {
            <button class="button button-quiet" type="button" [disabled]="saving" (click)="clear()">Clear rating</button>
          }
        </div>
      </form>
      <p class="muted editor-note">You can leave a finished book unrated or change its rating later.</p>
    </section>
  `
})
export class RatingEditorComponent implements OnChanges {
  private readonly api = inject(BookApiService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  @Input({ required: true }) book!: Book;
  @Output() saved = new EventEmitter<void>();

  readonly choices = [1, 2, 3, 4, 5];
  rating: number | null = null;
  ratingError = '';
  requestError = '';
  saving = false;

  ngOnChanges(): void {
    if (this.book) this.rating = this.book.rating;
  }

  submit(): void {
    this.ratingError = '';
    this.requestError = '';
    if (this.rating === null) {
      this.ratingError = 'Choose a rating from 1 to 5, or leave without saving.';
      return;
    }
    this.save(this.rating);
  }

  clear(): void {
    this.ratingError = '';
    this.requestError = '';
    this.save(null);
  }

  private save(rating: number | null): void {
    this.saving = true;
    this.api.setRating(this.book.id, rating).subscribe({
      next: () => {
        this.saving = false;
        this.changeDetector.detectChanges();
        this.saved.emit();
      },
      error: error => {
        this.saving = false;
        this.requestError = error?.error?.error?.message ?? 'The rating could not be saved. Try again.';
        this.changeDetector.detectChanges();
      }
    });
  }
}
