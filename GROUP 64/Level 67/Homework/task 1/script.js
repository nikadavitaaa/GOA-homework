function checkFields() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        alert("Please fill out all the fields.");
    } else {
        alert("Logged in sucsessfully");
    }
}
