package com.readinglist.service;

public class BookNotFoundException extends RuntimeException {
    public BookNotFoundException() {
        super("The book could not be found.");
    }
}
