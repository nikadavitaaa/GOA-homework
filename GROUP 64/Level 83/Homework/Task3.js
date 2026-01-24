const productPrices = new Map();

productPrices.set("Milk", 2);
productPrices.set("Bread", 1);
productPrices.set("Cheese", 5);
productPrices.set("Chocolate", 3);

for (const [key, value] of productPrices) {
    console.log(key, value);
}

const oldPrice = productPrices.get("Cheese");
productPrices.set("Cheese", oldPrice * 1.2);

console.log(productPrices);
