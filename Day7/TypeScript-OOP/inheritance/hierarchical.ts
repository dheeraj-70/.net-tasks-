// ================= HIERARCHICAL INHERITANCE =================
// Diagram 1: BankAccount -> SavingsAccount and CurrentAccount
// Many child classes extend the same parent class.

export {}; // makes this file a module so class names don't clash with other files

class BankAccount {
    accountNumber: number;
    balance: number;

    constructor(accountNumber: number, balance: number) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    deposit(amount: number): void {
        this.balance += amount;
        console.log(`Deposited Rs.${amount} into ${this.accountNumber}. New balance: Rs.${this.balance}`);
    }

    withdraw(amount: number): void {
        if (amount > this.balance) {
            console.log(`Withdrawal of Rs.${amount} failed. Insufficient balance (Rs.${this.balance}).`);
            return;
        }
        this.balance -= amount;
        console.log(`Withdrew Rs.${amount} from ${this.accountNumber}. New balance: Rs.${this.balance}`);
    }
}

class SavingsAccount extends BankAccount {
    interestRate: number;

    constructor(accountNumber: number, balance: number, interestRate: number) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }

    calculateInterest(): void {
        const interest = (this.balance * this.interestRate) / 100;
        console.log(`Yearly interest at ${this.interestRate}% on Rs.${this.balance} = Rs.${interest}`);
    }
}

class CurrentAccount extends BankAccount {
    overdraftLimit: number;

    constructor(accountNumber: number, balance: number, overdraftLimit: number) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }

    checkOverdraft(amount: number): void {
        if (amount <= this.balance + this.overdraftLimit) {
            console.log(`Rs.${amount} can be withdrawn (balance Rs.${this.balance} + overdraft Rs.${this.overdraftLimit}).`);
        } else {
            console.log(`Rs.${amount} is above the overdraft limit.`);
        }
    }
}

// ================= OBJECTS =================
console.log("===== Hierarchical Inheritance =====");

const savings = new SavingsAccount(1001234567, 50000, 4);
console.log("Savings Account:");
savings.deposit(10000);       // from BankAccount
savings.withdraw(5000);       // from BankAccount
savings.calculateInterest();  // own method

console.log("---");
const current = new CurrentAccount(2009876543, 20000, 10000);
console.log("Current Account:");
current.deposit(5000);         // from BankAccount
current.withdraw(30000);       // from BankAccount (fails)
current.checkOverdraft(30000); // own method
current.checkOverdraft(40000);
