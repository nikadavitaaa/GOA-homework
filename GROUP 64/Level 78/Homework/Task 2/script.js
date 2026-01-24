const counterElement = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");

let count = 0;

increaseBtn.addEventListener("click", () => {
    count++;
    counterElement.textContent = count;
});

decreaseBtn.addEventListener("click", () => {
    count--;
    counterElement.textContent = count;
});