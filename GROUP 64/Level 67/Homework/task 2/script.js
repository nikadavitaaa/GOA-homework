function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm").value;
    const welcome = document.getElementById("welcome");

    if (name === "" || email === "" || password === "" || confirm === "") {
        alert("Please fill out all the fields.");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please give us the correct email.");
        return;
    }

    if (password.length < 8) {
        alert("Password must contain 8 characters.");
        return;
    }

    if (password !== confirm) {
        alert("Password isn`t corrert");
        return;
    }

    alert("Registration succesful");
    welcome.textContent = "Hello, " + name + "!";
}
