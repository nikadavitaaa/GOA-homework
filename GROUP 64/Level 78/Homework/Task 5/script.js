const counterElement = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");

let count = sessionStorage.getItem("sessionCounter");
if (count !== null) {
    count = Number(count);
    counterElement.textContent = count;
} else {
    count = 0;
}

increaseBtn.addEventListener("click", () => {
    count++;
    counterElement.textContent = count;
    sessionStorage.setItem("sessionCounter", count);
});

decreaseBtn.addEventListener("click", () => {
    count--;
    counterElement.textContent = count;
    sessionStorage.setItem("sessionCounter", count);
});