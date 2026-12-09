CREATE TABLE IF NOT EXISTS book (
    id uuid PRIMARY KEY,
    title text NOT NULL CONSTRAINT book_title_nonblank CHECK (length(trim(title)) > 0),
    author text NOT NULL,
    status varchar(32) NOT NULL CONSTRAINT book_status_valid
        CHECK (status IN ('WANT_TO_READ', 'READING', 'FINISHED')),
    rating smallint CONSTRAINT book_rating_range CHECK (rating IS NULL OR rating BETWEEN 1 AND 5)
);
