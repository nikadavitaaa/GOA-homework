export default class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}

export function printName(product) {
    console.log(product.name);
}

export function printPrice(product) {
    console.log(product.price);
}
