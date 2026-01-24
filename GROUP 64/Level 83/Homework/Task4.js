const users = new Map();

users.set(101, "Nika");
users.set(102, "Ana");
users.set(103, "Luka");
users.set(104, "Mariam");

console.log([...users.keys()]);
console.log([...users.values()]);
console.log([...users.entries()]);
