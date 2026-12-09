package com.readinglist.api;

import com.readinglist.service.BookNotFoundException;
import com.readinglist.service.BookValidationException;
import com.readinglist.service.UnsupportedMediaTypeException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class BookApiExceptionHandler {
    @ExceptionHandler(BookValidationException.class)
    public ResponseEntity<ApiErrorResponse> validation(BookValidationException exception) {
        return error(HttpStatus.BAD_REQUEST, "VALIDATION_ERROR", exception.getMessage(), exception.getField());
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiErrorResponse> invalidJson(HttpMessageNotReadableException exception) {
        String message = exception.getMessage() != null && exception.getMessage().contains("rating is required")
                ? "A rating value is required."
                : "The request body is invalid.";
        String field = message.startsWith("A rating") ? "rating" : null;
        return error(HttpStatus.BAD_REQUEST, "VALIDATION_ERROR", message, field);
    }

    @ExceptionHandler(BookNotFoundException.class)
    public ResponseEntity<ApiErrorResponse> notFound(BookNotFoundException exception) {
        return error(HttpStatus.NOT_FOUND, "BOOK_NOT_FOUND", exception.getMessage(), null);
    }

    @ExceptionHandler({HttpMediaTypeNotSupportedException.class, UnsupportedMediaTypeException.class})
    public ResponseEntity<ApiErrorResponse> unsupportedMediaType(Exception exception) {
        return error(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "UNSUPPORTED_MEDIA_TYPE",
                "Send the request as JSON.", null);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiErrorResponse> unexpected(Exception exception) {
        return error(HttpStatus.INTERNAL_SERVER_ERROR, "INTERNAL_ERROR",
                "The request could not be completed.", null);
    }

    private ResponseEntity<ApiErrorResponse> error(HttpStatus status, String code, String message, String field) {
        return ResponseEntity.status(status).body(new ApiErrorResponse(new ApiError(code, message, field)));
    }
}
