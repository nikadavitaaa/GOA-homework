async function getProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");

        const products = await response.json();

        const container = document.getElementById("products");

        products.forEach(product => {
            const div = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = product.title;

            const category = document.createElement("p");
            category.textContent = "კატეგორია: " + product.category;

            const img = document.createElement("img");
            img.src = product.image;
            img.width = 100;

            div.appendChild(title);
            div.appendChild(category);
            div.appendChild(img);

            container.appendChild(div);
        });

    } catch (error) {
        console.log("შეცდომა მოხდა:", error);
    }
}

getProducts();