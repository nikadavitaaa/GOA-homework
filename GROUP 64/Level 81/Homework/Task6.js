class BankAccount {
    static accountsCount = 0;

    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
        BankAccount.accountsCount++;
    }

    deposit(amount) {
        this.balance += amount;
    }

    static getAccountsCount() {
        return BankAccount.accountsCount;
    }
}

const account1 = new BankAccount("Luka", 1000);
const account2 = new BankAccount("Nika", 500);

console.log(BankAccount.getAccountsCount());
