document.addEventListener("DOMContentLoaded", function () {
    console.log("Page loaded without window.onload");
});

const btn = document.getElementById("clickBtn");
const output = document.getElementById("output");

btn.addEventListener("click", function () {
    output.textContent = "Button clicked!";
});

setTimeout(() => console.log("1 second passed"), 1000);

let count = 0;
const interval = setInterval(() => {
    count++;
    console.log("Interval count:", count);
    if (count >= 5) clearInterval(interval);
}, 1000);