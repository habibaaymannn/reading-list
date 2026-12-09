import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookApiService } from './book-api.service';
import { Book, READING_STATUSES, ReadingStatus, statusLabel } from './book.model';

@Component({
  selector: 'app-status-editor',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="panel editor-panel" aria-labelledby="status-title">
      <p class="eyebrow">UPDATE YOUR PROGRESS</p>
      <h2 id="status-title">Change reading status</h2>
      <p class="editor-intro"><strong>{{ book.title }}</strong> by {{ book.author }}</p>
      <form (ngSubmit)="submit()">
        <div class="form-field">
          <label for="book-status">Reading status</label>
          <select id="book-status" name="status" [(ngModel)]="status">
            @for (option of statuses; track option) {
              <option [ngValue]="option">{{ statusLabel(option) }}</option>
            }
          </select>
        </div>
        @if (requestError) { <p class="field-error" role="alert">{{ requestError }}</p> }
        <div class="form-actions">
          <button class="button button-primary" type="submit" [disabled]="saving">
            {{ saving ? 'Saving…' : 'Save status' }}
          </button>
        </div>
      </form>
      <p class="muted editor-note">Any saved rating stays with the book and appears in your list when its status is Finished.</p>
    </section>
  `
})
export class StatusEditorComponent implements OnChanges {
  private readonly api = inject(BookApiService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  @Input({ required: true }) book!: Book;
  @Output() saved = new EventEmitter<void>();

  readonly statuses = READING_STATUSES;
  readonly statusLabel = statusLabel;
  status: ReadingStatus = 'WANT_TO_READ';
  requestError = '';
  saving = false;

  ngOnChanges(): void {
    if (this.book) this.status = this.book.status;
  }

  submit(): void {
    this.saving = true;
    this.requestError = '';
    this.api.changeStatus(this.book.id, this.status).subscribe({
      next: () => {
        this.saving = false;
        this.changeDetector.detectChanges();
        this.saved.emit();
      },
      error: error => {
        this.saving = false;
        this.requestError = error?.error?.error?.message ?? 'The status could not be changed. Try again.';
        this.changeDetector.detectChanges();
      }
    });
  }
}
