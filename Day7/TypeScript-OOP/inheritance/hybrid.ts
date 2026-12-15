// ================= HYBRID INHERITANCE =================
// A mix of two or more types of inheritance
// (here: hierarchical + multilevel + multiple using an interface).

export {}; // makes this file a module so class names don't clash with other files

// ---------- Diagram 1: University Management System ----------
// Person -> Student and Teacher (hierarchical)
// ResearchStudent extends Student and implements Researcher (multiple)

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayDetails(): void {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}

class Student extends Person {
    rollNo: number;

    constructor(name: string, age: number, rollNo: number) {
        super(name, age);
        this.rollNo = rollNo;
    }

    attendClass(): void {
        console.log(`${this.name} (Roll No: ${this.rollNo}) is attending class.`);
    }
}

class Teacher extends Person {
    subject: string;

    constructor(name: string, age: number, subject: string) {
        super(name, age);
        this.subject = subject;
    }

    teach(): void {
        console.log(`${this.name} is teaching ${this.subject}.`);
    }
}

interface Researcher {
    conductResearch(): void;
}

class ResearchStudent extends Student implements Researcher {
    researchTopic: string;

    constructor(name: string, age: number, rollNo: number, researchTopic: string) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }

    conductResearch(): void {
        console.log(`${this.name} is conducting research on "${this.researchTopic}".`);
    }

    submitThesis(): void {
        console.log(`${this.name} submitted the thesis on "${this.researchTopic}".`);
    }
}

// ---------- Diagram 2: E-Commerce Application ----------
// User -> Customer and Seller (hierarchical)
// Customer -> PremiumCustomer -> PremiumBuyer (multilevel)
// PremiumBuyer implements Payable (multiple)

class User {
    userId: number;
    name: string;

    constructor(userId: number, name: string) {
        this.userId = userId;
        this.name = name;
    }

    login(): void {
        console.log(`${this.name} (User ID: ${this.userId}) logged in.`);
    }

    logout(): void {
        console.log(`${this.name} logged out.`);
    }
}

class Customer extends User {
    placeOrder(): void {
        console.log(`${this.name} placed an order.`);
    }

    viewOrders(): void {
        console.log(`${this.name} is viewing their orders.`);
    }
}

class Seller extends User {
    addProduct(): void {
        console.log(`${this.name} added a new product.`);
    }

    manageProducts(): void {
        console.log(`${this.name} is managing their products.`);
    }
}

class PremiumCustomer extends Customer {
    discount: number;

    constructor(userId: number, name: string, discount: number) {
        super(userId, name);
        this.discount = discount;
    }

    applyDiscount(): void {
        console.log(`${this.discount}% discount applied for ${this.name}.`);
    }
}

interface Payable {
    makePayment(): void;
}

class PremiumBuyer extends PremiumCustomer implements Payable {
    membership: string;

    constructor(userId: number, name: string, discount: number, membership: string) {
        super(userId, name, discount);
        this.membership = membership;
    }

    buyProduct(): void {
        console.log(`${this.name} (${this.membership} member) bought a product.`);
    }

    makePayment(): void {
        console.log(`${this.name} completed the payment.`);
    }
}

// ================= OBJECTS =================
console.log("===== Hybrid Inheritance =====");

console.log("Diagram 1: University Management System");
const student = new Student("Ravi", 20, 101);
student.displayDetails();
student.attendClass();

const teacher = new Teacher("Dr. Sharma", 48, "Data Structures");
teacher.displayDetails();
teacher.teach();

const researchStudent = new ResearchStudent("Priya", 26, 701, "Quantum Computing");
researchStudent.displayDetails();  // from Person
researchStudent.attendClass();     // from Student
researchStudent.conductResearch(); // from Researcher interface
researchStudent.submitThesis();    // own method

console.log("---");
console.log("Diagram 2: E-Commerce Application");
const seller = new Seller(2001, "Kiran Traders");
seller.login();
seller.addProduct();
seller.manageProducts();
seller.logout();

const customer = new Customer(3001, "Meena");
customer.login();
customer.placeOrder();
customer.viewOrders();
customer.logout();

const premiumBuyer = new PremiumBuyer(4001, "Arjun", 15, "Gold");
premiumBuyer.login();         // from User
premiumBuyer.placeOrder();    // from Customer
premiumBuyer.viewOrders();    // from Customer
premiumBuyer.applyDiscount(); // from PremiumCustomer
premiumBuyer.buyProduct();    // own method
premiumBuyer.makePayment();   // from Payable interface
premiumBuyer.logout();
