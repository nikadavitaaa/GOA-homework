const owner = "owner";
const bal = "bal";
const balanceKey = bal + "ance";

const account = {
    [owner]: "Nika",
    [balance]: 0,
    deposit(amount) {
        this.balance += amount;
    }
};

account.deposit(100);
account.deposit(50);

const person = {
    firstName: "saso",
    lastName: "warkvetili",
    age: 25,
    balance: 200
};

const personAccount = Object.assign({}, account, person);

console.log("account: ", account);
console.log("person: ", person);
console.log("personAccount: ", personAccount);

const dataArr = [10, 20, 30];

const [a, b, c] = dataArr;

console.log("a:", a);
console.log("b:", b);
console.log("c:", c);
