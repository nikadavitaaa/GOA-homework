const data = [
    { id: 1, name: "Nika", balance: 120 },
    { id: 2, name: "Ana", balance: 200 },
    { id: 3, name: "Luka", balance: 150 }
];

localStorage.setItem("usersData", JSON.stringify(data));

const retrievedData = JSON.parse(localStorage.getItem("usersData"));

console.log(retrievedData);
