package com.readinglist.domain;

public record BookResponse(String id, String title, String author, ReadingStatus status, Integer rating) {
}
