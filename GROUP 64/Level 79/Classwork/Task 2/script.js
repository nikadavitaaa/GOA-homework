async function getProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");

        const products = await response.json();

        const productsContainer = document.getElementById("products");

        products.forEach(product => {
            const productDiv = document.createElement("div");
            productDiv.classList.add("product");

            productDiv.innerHTML = `
                <h3>${product.title}</h3>
                <p>Category: ${product.category}</p>
                <img src="${product.image}">
            `;

            productsContainer.appendChild(productDiv);
        });

    } catch (error) {
        console.log("Error loading products:", error);
    }
}

