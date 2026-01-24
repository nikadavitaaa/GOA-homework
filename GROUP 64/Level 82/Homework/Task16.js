const people = [
    { name: "Nika", age: 16 },
    { name: "Ana", age: 22 },
    { name: "Luka", age: 17 },
    { name: "Mariam", age: 30 }
];

const under18 = people.filter(person => person.age < 18);
const adults = people.filter(person => person.age >= 18);

console.log(under18);
console.log(adults);
