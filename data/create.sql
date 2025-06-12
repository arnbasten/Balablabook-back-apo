
BEGIN;

DROP TABLE IF EXISTS "author", "genre", "book", "list", "user", "author_book", "book_genre", "list_book", "review";

CREATE TABLE "author" (
    id SERIAL PRIMARY KEY UNIQUE,
    lastname VARCHAR(32) NOT NULL,
    firstname VARCHAR(32) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE "genre" (
    id SERIAL PRIMARY KEY UNIQUE,
    label VARCHAR(64) NOT NULL
);

CREATE TABLE "book" (
    id SERIAL PRIMARY KEY UNIQUE,
    isbn VARCHAR(14) NOT NULL,
    title VARCHAR(128) NOT NULL,
    description TEXT NOT NULL,
    published_year VARCHAR(32) NOT NULL,
    edition VARCHAR(128) NOT NULL,
    picture TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE "user" (
    id SERIAL PRIMARY KEY UNIQUE,
    lastname VARCHAR(32) NOT NULL,
    firstname VARCHAR(32) NOT NULL,
    email VARCHAR(64) NOT NULL UNIQUE,
    password VARCHAR(192) NOT NULL,
    pseudo VARCHAR(32) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


CREATE TABLE "list" (
    id SERIAL PRIMARY KEY UNIQUE,
    name VARCHAR(32) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    user_id INT NOT NULL REFERENCES "user"(id)
);

CREATE TABLE "author_book" (
    id SERIAL PRIMARY KEY UNIQUE,
    author_id INT NOT NULL REFERENCES "author"(id),
    book_id INT NOT NULL REFERENCES "book"(id)
);

CREATE TABLE "book_genre" (
    id SERIAL PRIMARY KEY UNIQUE,
    genre_id INT NOT NULL REFERENCES "genre"(id),
    book_id INT NOT NULL REFERENCES "book"(id)
);

CREATE TABLE "list_book" (
    id SERIAL PRIMARY KEY UNIQUE,
    statut VARCHAR(32),
    list_id INT NOT NULL REFERENCES "list"(id),
    book_id INT NOT NULL REFERENCES "book"(id)
);

CREATE TABLE "review" (
    id SERIAL PRIMARY KEY UNIQUE,
    rating VARCHAR(64),
    review VARCHAR(64),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    user_id INT NOT NULL REFERENCES "user"(id),
    book_id INT NOT NULL REFERENCES "book"(id)
);

COMMIT;