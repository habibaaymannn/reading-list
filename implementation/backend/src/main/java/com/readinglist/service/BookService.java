package com.readinglist.service;

import com.readinglist.domain.AddBookRequest;
import com.readinglist.domain.BookListResponse;
import com.readinglist.domain.BookResponse;
import com.readinglist.domain.ChangeBookStatusRequest;
import com.readinglist.domain.SetBookRatingRequest;

public interface BookService {
    BookResponse addBook(AddBookRequest request);

    BookListResponse listBooks();

    BookResponse changeStatus(String bookId, ChangeBookStatusRequest request);

    BookResponse setRating(String bookId, SetBookRatingRequest request);
}
