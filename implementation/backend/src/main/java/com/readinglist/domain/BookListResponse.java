package com.readinglist.domain;

import java.util.List;

public record BookListResponse(List<BookResponse> books) {
}
