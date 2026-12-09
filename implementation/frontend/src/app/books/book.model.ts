export type ReadingStatus = 'WANT_TO_READ' | 'READING' | 'FINISHED';

export interface Book {
  id: string;
  title: string;
  author: string;
  status: ReadingStatus;
  rating: number | null;
}

export interface BookEnvelope {
  book: Book;
}

export interface BookListResponse {
  books: Book[];
}

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    field?: string;
  };
}

export const READING_STATUSES: ReadingStatus[] = ['WANT_TO_READ', 'READING', 'FINISHED'];

export function statusLabel(status: ReadingStatus): string {
  switch (status) {
    case 'WANT_TO_READ': return 'Want to read';
    case 'READING': return 'Reading';
    case 'FINISHED': return 'Finished';
  }
}
