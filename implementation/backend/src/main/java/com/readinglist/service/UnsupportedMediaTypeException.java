package com.readinglist.service;

public class UnsupportedMediaTypeException extends RuntimeException {
    public UnsupportedMediaTypeException() {
        super("The request must use JSON.");
    }
}
