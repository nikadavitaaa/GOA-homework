const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const welcomeDiv = document.getElementById("welcomeDiv");
const welcomeText = document.getElementById("welcomeText");
const logoutBtn = document.getElementById("logoutBtn");
const registerDiv = document.getElementById("registerDiv");
const loginDiv = document.getElementById("loginDiv");

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value.trim();

    if (username && password) {
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);
        alert("Registration successful! You can now login.");
        registerForm.reset();
    }
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const storedUsername = localStorage.getItem("username");
    const storedPassword = localStorage.getItem("password");

    if (username === storedUsername && password === storedPassword) {
        registerDiv.style.display = "none";
        loginDiv.style.display = "none";
        welcomeDiv.style.display = "block";
        welcomeText.textContent = `Welcome ${username}`;
        loginForm.reset();
    } else {
        alert("Username or Password doesn`t match!");
    }
});

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("username");
    localStorage.removeItem("password");
    welcomeDiv.style.display = "none";
    registerDiv.style.display = "block";
    loginDiv.style.display = "block";
});