package com.readinglist.service;

public class UnexpectedApplicationException extends RuntimeException {
    public UnexpectedApplicationException(Throwable cause) {
        super("The request could not be completed.", cause);
    }
}
