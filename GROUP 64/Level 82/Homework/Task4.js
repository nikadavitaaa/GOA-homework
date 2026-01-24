class Account {
    static count = 0;

    constructor(firstName, lastName, password) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.#password = password;

        Account.objectCount();
    }

    #password;

    get password() {
        return this.#password;
    }

    set password(newPassword) {
        if (newPassword.length < 6) {
            console.log("Password უნდა იყოს მინიმუმ 6 სიმბოლო");
        } else {
            this.#password = newPassword;
        }
    }

    printFullName() {
        console.log(`${this.firstName} ${this.lastName}`);
    }

    static objectCount() {
        Account.count++;
    }
}

const acc1 = new Account("Nika", "Davitashvili", "secret123");
const acc2 = new Account("Luka", "Giorgadze", "mypassword");

console.log(acc1.password);

acc1.password = "newpass";
acc1.password = "newsecret";
console.log(acc1.password);

acc1.printFullName();

console.log(Account.count);
