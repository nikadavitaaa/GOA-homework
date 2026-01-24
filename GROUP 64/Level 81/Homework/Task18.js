const movie = {
    title: "Fury",
    director: "David Ayer",
    year: 2014,
    country: "USA"
};

const { year, country, ...details } = movie;

console.log(details);
console.log(year);
console.log(country);
