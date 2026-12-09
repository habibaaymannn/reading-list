package com.readinglist.api;

import com.readinglist.domain.AddBookRequest;
import com.readinglist.domain.BookEnvelope;
import com.readinglist.domain.BookListResponse;
import com.readinglist.domain.ChangeBookStatusRequest;
import com.readinglist.domain.SetBookRatingRequest;
import com.readinglist.service.BookService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/books")
public class BookController {
    private final BookService books;

    public BookController(BookService books) {
        this.books = books;
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<BookEnvelope> addBook(@RequestBody AddBookRequest request) {
        return ResponseEntity.status(201).body(new BookEnvelope(books.addBook(request)));
    }

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public BookListResponse listBooks() {
        return books.listBooks();
    }

    @PatchMapping(path = "/{bookId}/status", consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public BookEnvelope changeStatus(@PathVariable String bookId,
                                     @RequestBody ChangeBookStatusRequest request) {
        return new BookEnvelope(books.changeStatus(bookId, request));
    }

    @PutMapping(path = "/{bookId}/rating", consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public BookEnvelope setRating(@PathVariable String bookId,
                                  @RequestBody SetBookRatingRequest request) {
        return new BookEnvelope(books.setRating(bookId, request));
    }
}
