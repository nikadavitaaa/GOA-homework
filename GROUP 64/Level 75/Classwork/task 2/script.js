const products = [
    {name: "product1", price: 100, desc: "asdyqwe rtyuio plmnbv asdqqw"},
    {name: "product2", price: 200, desc: "qwert asdfg zxcvb trewq poiuy"},
    {name: "product3", price: 300, desc: "mnxzlk qpwore tyisad bnvtru"},
    {name: "product4", price: 400, desc: "opasd qwelmz tyrbvc jkhgfd"},
];
const container = document.getElementById("productsContainer");

for (let i = 0; i < products.length; i++) {
    const product = products[i];

    container.innerHTML += `
        <div class="product">
            <h2>${product.name}</h2>
            <p>${product.desc}</p>
            <p>Price: ${product.price}₾</p>
            <button>Buy</button>
        </div>
        <hr>
    `;
}
