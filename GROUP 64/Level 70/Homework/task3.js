function Book(title, author, year, available) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.available = available;

    this.toggleAvailability = function () {
        this.available = !this.available;
        console.log(`${this.title} availability changed: ${this.available}`);
    };
}

const book1 = new Book("Harry Potter", "J.K. Rowling", 1997, true);
const book2 = new Book("Blood Meridian", "Cormac McCarthy", 1985, false);

book1.toggleAvailability();
book2.toggleAvailability();

console.log(book1);
console.log(book2);