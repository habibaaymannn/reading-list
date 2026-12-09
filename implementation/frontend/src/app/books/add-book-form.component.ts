import { ChangeDetectorRef, Component, EventEmitter, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookApiService } from './book-api.service';

@Component({
  selector: 'app-add-book-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="panel editor-panel" aria-labelledby="add-title">
      <p class="eyebrow">NEW STORY</p>
      <h2 id="add-title">Add a book</h2>
      <p class="editor-intro">Save a title now. You can update its reading status later.</p>
      <form (ngSubmit)="submit()" novalidate>
        <div class="form-field">
          <label for="book-title">Title <span aria-hidden="true">*</span></label>
          <input id="book-title" name="title" [(ngModel)]="title" required autocomplete="off"
            aria-describedby="title-help title-error" [attr.aria-invalid]="titleError ? 'true' : null">
          <small id="title-help">A title is needed to add a book.</small>
          @if (titleError) { <p id="title-error" class="field-error" role="alert">{{ titleError }}</p> }
        </div>
        <div class="form-field">
          <label for="book-author">Author <span class="optional">(optional)</span></label>
          <input id="book-author" name="author" [(ngModel)]="author" autocomplete="name">
        </div>
        @if (requestError) { <p class="field-error" role="alert">{{ requestError }}</p> }
        <div class="form-actions">
          <button class="button button-primary" type="submit" [disabled]="saving">
            {{ saving ? 'Adding…' : 'Add to my list' }}
          </button>
        </div>
      </form>
    </section>
  `
})
export class AddBookFormComponent {
  private readonly api = inject(BookApiService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  @Output() saved = new EventEmitter<void>();

  title = '';
  author = '';
  titleError = '';
  requestError = '';
  saving = false;

  submit(): void {
    this.titleError = '';
    this.requestError = '';
    if (!this.title.trim()) {
      this.titleError = 'The title is required.';
      return;
    }
    this.saving = true;
    this.api.add(this.title.trim(), this.author).subscribe({
      next: () => {
        this.saving = false;
        this.changeDetector.detectChanges();
        this.saved.emit();
      },
      error: error => {
        this.saving = false;
        this.requestError = error?.error?.error?.message ?? 'The book could not be added. Try again.';
        this.changeDetector.detectChanges();
      }
    });
  }
}
