const products = [
    { name: "Milk", price: 2 },
    { name: "Bread", price: 1 },
    { name: "Cheese", price: 5 },
    { name: "Chocolate", price: 3 }
];

const cheapProducts = products.filter(product => product.price < 3);

console.log(cheapProducts);
