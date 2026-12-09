package com.readinglist.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.util.UUID;

@Entity
@Table(name = "book")
public class Book {
    @Id
    @Column(name = "id", nullable = false, columnDefinition = "uuid")
    private UUID id;

    @Column(name = "title", nullable = false, columnDefinition = "text")
    private String title;

    @Column(name = "author", nullable = false, columnDefinition = "text")
    private String author;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 32)
    private ReadingStatus status;

    @Column(name = "rating")
    private Short rating;

    protected Book() {
    }

    public Book(String title, String author, ReadingStatus status, Integer rating) {
        this.id = UUID.randomUUID();
        this.title = title;
        this.author = author;
        this.status = status;
        this.rating = rating == null ? null : rating.shortValue();
    }

    public UUID getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getAuthor() {
        return author;
    }

    public ReadingStatus getStatus() {
        return status;
    }

    public Integer getRating() {
        return rating == null ? null : rating.intValue();
    }

    public void changeStatus(ReadingStatus status) {
        this.status = status;
    }

    public void setRating(Integer rating) {
        this.rating = rating == null ? null : rating.shortValue();
    }
}
