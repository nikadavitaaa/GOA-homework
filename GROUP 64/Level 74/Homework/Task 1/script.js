const cart = [];
const cartTableBody = document.querySelector("#cartTable tbody");
const totalPriceEl = document.getElementById("totalPrice");
const addItemForm = document.getElementById("addItemForm");

function renderCart() {
    cartTableBody.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const row = document.createElement("tr");

        const subtotal = item.price * item.quantity;
        total += subtotal;

        row.innerHTML = `
    <td>${item.name}</td>
    <td>${item.price.toFixed(2)}</td>
    <td>
        <input type="number" value="${item.quantity}" min="1" data-index="${index}" class="quantityInput">
    </td>
    <td>${subtotal.toFixed(2)}</td>
    <td><button class="remove" data-index="${index}">Remove</button></td>
    `;

        cartTableBody.appendChild(row);
    });

    if (total > 100) {
        total = total * 0.9;
    }

    totalPriceEl.textContent = "Total: $" + total.toFixed(2);

    document.querySelectorAll(".remove").forEach(btn => {
        btn.addEventListener("click", function () {
            const index = parseInt(this.dataset.index);
            cart.splice(index, 1);
            renderCart();
        });
    });

    document.querySelectorAll(".quantityInput").forEach(input => {
        input.addEventListener("change", function () {
            const index = parseInt(this.dataset.index);
            const newQty = parseInt(this.value);
            if (newQty > 0) {
                cart[index].quantity = newQty;
                renderCart();
            }
        });
    });
}

addItemForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("itemName").value.trim();
    const price = parseFloat(document.getElementById("itemPrice").value);
    const quantity = parseInt(document.getElementById("itemQuantity").value);

    if (name && price > 0 && quantity > 0) {
        cart.push({ name, price, quantity });
        renderCart();
        addItemForm.reset();
    }
});