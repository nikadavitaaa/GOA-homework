let accounts = [];

class Account {
    constructor(Fname, Lname, Email, Pass) {
        this.Fname = Fname;
        this.Lname = Lname;
        this.Email = Email;
        this.Pass = Pass;
    }
}

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    createAccount();
});

const createdNewAcc = () => {
    const Fname = document.getElementById("Fname").value;
    const Lname = document.getElementById("Lname").value;
    const Email = document.getElementById("Email").value;
    const Pass = document.getElementById("Pass").value;

    const account = new Account(Fname, Lname, Email, Pass);

    accounts.push(account);

    console.log("new acc:", account);
    console.log("all accs:", accounts);

};
