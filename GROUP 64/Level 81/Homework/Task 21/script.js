class User {
    static registrationCount = 0;

    #firstName;
    #lastName;
    #age;

    constructor(firstName, lastName, age) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        User.registrationCount++;
    }

    static getRegistrations() {
        return User.registrationCount;
    }

    get firstName() {
        return this.#firstName;
    }

    set firstName(value) {
        if (!value || value.length < 2) throw new Error("სახელი უნდა იყოს მინიმუმ 2 სიმბოლო");
        this.#firstName = value;
    }

    get lastName() {
        return this.#lastName;
    }

    set lastName(value) {
        if (!value || value.length < 2) throw new Error("გვარი უნდა იყოს მინიმუმ 2 სიმბოლო");
        this.#lastName = value;
    }

    get age() {
        return this.#age;
    }

    set age(value) {
        if (!Number.isInteger(Number(value)) || value < 1 || value > 120) {
            throw new Error("ასაკი უნდა იყოს 1-დან 120-მდე რიცხვი");
        }
        this.#age = Number(value);
    }

    printDetails() {
        console.log(`Name: ${this.firstName} ${this.lastName}, Age: ${this.age}`);
    }
}

const form = document.getElementById("registrationForm");
const errorDiv = document.getElementById("error");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorDiv.textContent = "";

    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const age = document.getElementById("age").value;

    try {
        const newUser = new User(firstName, lastName, age);
        newUser.printDetails();
        alert(`Registration successful! Total users: ${User.getRegistrations()}`);
        form.reset();
    } catch (err) {
        errorDiv.textContent = err.message;
    }
});