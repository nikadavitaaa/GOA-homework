const div = document.getElementById("div1");
const section = document.getElementById("section1");
const button = document.getElementById("button1");

// Capturing
div.addEventListener("click", () => console.log("DIV clicked - capturing"), true);
section.addEventListener("click", () => console.log("SECTION clicked - capturing"), true);
button.addEventListener("click", () => console.log("BUTTON clicked - capturing"), true);

// Bubbling
div.addEventListener("click", () => console.log("DIV clicked - bubbling"), false);
section.addEventListener("click", () => console.log("SECTION clicked - bubbling"), false);
button.addEventListener("click", () => console.log("BUTTON clicked - bubbling"), false);