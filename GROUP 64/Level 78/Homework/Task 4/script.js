const form = document.getElementById("nameForm");
const input = document.getElementById("nameInput");
const greeting = document.getElementById("greeting");
const logoutBtn = document.getElementById("logoutBtn");

const storedName = localStorage.getItem("username");
if (storedName) {
    greeting.textContent = `გამარჯობა ${storedName}`;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = input.value.trim();
    if (name) {
        localStorage.setItem("username", name);
        greeting.textContent = `გამარჯობა ${name}`;
        input.value = "";
    }
});

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("username");
    greeting.textContent = "თქვენ გახვედით სისტემიდან";
});