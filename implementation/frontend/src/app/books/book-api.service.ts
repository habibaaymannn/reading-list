import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { BookEnvelope, BookListResponse, ReadingStatus } from './book.model';

@Injectable({ providedIn: 'root' })
export class BookApiService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = '/api/books';

  list(): Observable<BookListResponse> {
    return this.http.get<BookListResponse>(this.endpoint);
  }

  add(title: string, author: string): Observable<BookEnvelope> {
    return this.http.post<BookEnvelope>(this.endpoint, { title, author });
  }

  changeStatus(bookId: string, status: ReadingStatus): Observable<BookEnvelope> {
    return this.http.patch<BookEnvelope>(`${this.endpoint}/${encodeURIComponent(bookId)}/status`, { status });
  }

  setRating(bookId: string, rating: number | null): Observable<BookEnvelope> {
    return this.http.put<BookEnvelope>(`${this.endpoint}/${encodeURIComponent(bookId)}/rating`, { rating });
  }
}
