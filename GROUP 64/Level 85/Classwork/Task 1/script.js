const jsonData = `
[
    { "name": "Nika", "balance": 1200 },
    { "name": "Luka", "balance": 800 }
]
`;

const accounts = JSON.parse(jsonData);

console.log(accounts);
console.log(accounts[0].name);
console.log(accounts[1].balance);

