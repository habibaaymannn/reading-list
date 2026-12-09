package com.readinglist.service;

public class BookValidationException extends RuntimeException {
    private final String field;

    public BookValidationException(String message, String field) {
        super(message);
        this.field = field;
    }

    public String getField() {
        return field;
    }
}
