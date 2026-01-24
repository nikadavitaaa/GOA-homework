const books = [
    { title: "Fury", author: "David Ayer" },
    { title: "The Hobbit", author: "J.R.R. Tolkien" },
    { title: "Dune", author: "Frank Herbert" }
];

const formattedBooks = books.map(book => `${book.title} by ${book.author}`);

console.log(formattedBooks);
