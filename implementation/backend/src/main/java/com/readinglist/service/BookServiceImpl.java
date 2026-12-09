package com.readinglist.service;

import com.readinglist.domain.AddBookRequest;
import com.readinglist.domain.Book;
import com.readinglist.domain.BookListResponse;
import com.readinglist.domain.BookRepository;
import com.readinglist.domain.BookResponse;
import com.readinglist.domain.ChangeBookStatusRequest;
import com.readinglist.domain.ReadingStatus;
import com.readinglist.domain.SetBookRatingRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class BookServiceImpl implements BookService {
    private final BookRepository books;

    public BookServiceImpl(BookRepository books) {
        this.books = books;
    }

    @Override
    @Transactional
    public BookResponse addBook(AddBookRequest request) {
        if (request == null || request.title() == null || request.title().isBlank()) {
            throw new BookValidationException("The title is required.", "title");
        }
        String title = request.title().strip();
        String author = request.author() == null || request.author().isBlank()
                ? "NA" : request.author().strip();
        return response(books.save(new Book(title, author, ReadingStatus.WANT_TO_READ, null)));
    }

    @Override
    @Transactional(readOnly = true)
    public BookListResponse listBooks() {
        List<BookResponse> results = books.findAllByOrderByTitleAscAuthorAscIdAsc()
                .stream().map(this::response).toList();
        return new BookListResponse(results);
    }

    @Override
    @Transactional
    public BookResponse changeStatus(String bookId, ChangeBookStatusRequest request) {
        Book book = findBook(bookId);
        if (request == null || request.status() == null) {
            throw new BookValidationException("Choose a reading status.", "status");
        }
        book.changeStatus(request.status());
        return response(books.save(book));
    }

    @Override
    @Transactional
    public BookResponse setRating(String bookId, SetBookRatingRequest request) {
        Book book = findBook(bookId);
        if (book.getStatus() != ReadingStatus.FINISHED) {
            throw new BookValidationException("Only finished books can be rated.", "rating");
        }
        Integer rating = request == null ? null : request.rating();
        if (rating != null && (rating < 1 || rating > 5)) {
            throw new BookValidationException("Choose a rating from 1 to 5.", "rating");
        }
        book.setRating(rating);
        return response(books.save(book));
    }

    private Book findBook(String bookId) {
        UUID id;
        try {
            id = UUID.fromString(bookId);
        } catch (IllegalArgumentException | NullPointerException exception) {
            throw new BookValidationException("The book ID is invalid.", "bookId");
        }
        return books.findById(id).orElseThrow(BookNotFoundException::new);
    }

    private BookResponse response(Book book) {
        Integer rating = book.getStatus() == ReadingStatus.FINISHED ? book.getRating() : null;
        return new BookResponse(book.getId().toString(), book.getTitle(), book.getAuthor(), book.getStatus(), rating);
    }
}
