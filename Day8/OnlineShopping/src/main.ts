// ================= MAIN: Online Shopping Management System =================
// All modules are brought together here using import.

import { User } from "./models/User";
import { Admin } from "./models/Admin";
import { Customer } from "./models/Customer";
import { Product } from "./models/Product";
import { Order } from "./interfaces/Order";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

// ---------- Generic storage for three different types ----------
const productStore = new Storage<Product>();
const customerStore = new Storage<Customer>();
const orderStore = new Storage<Order>();

// ---------- 1. Users and roles (abstraction + inheritance) ----------
console.log("========== 1. USERS AND ROLES ==========");
const admin = new Admin(1, "Arjun", "admin@shop.com", productStore);
const customer1 = new Customer(101, "Priya", "priya@gmail.com", productStore);
const customer2 = new Customer(102, "Rahul", "rahul@gmail.com", productStore);

customerStore.addItem(customer1);
customerStore.addItem(customer2);

// A User variable can hold any child class. Each one shows its own role.
const users: User[] = [admin, customer1, customer2];
users.forEach(function (user) {
    user.login();       // concrete method from User
    user.displayRole(); // abstract method, different in each class
});

// const u = new User(...);  -> Error: cannot create an instance of an abstract class

// ---------- 2. Admin manages products (interface) ----------
console.log("\n========== 2. ADMIN: ADD / UPDATE / DELETE ==========");
admin.addProduct(new Product(1, "Laptop", 55000));
admin.addProduct(new Product(2, "Headphones", 2000));
admin.addProduct(new Product(3, "Smart Watch", 4500));
admin.addProduct(new Product(4, "USB Cable", 300));

admin.updateProduct(2, "Wireless Headphones", 2500);
admin.deleteProduct(4);
admin.deleteProduct(99); // product that does not exist

// ---------- 3. Encapsulation ----------
console.log("\n========== 3. ENCAPSULATION ==========");
const laptop = productStore.getItem(0);
console.log(`Using getters -> ID: ${laptop.getProductId()}, Name: ${laptop.getProductName()}, Price: Rs.${laptop.getPrice()}`);

laptop.setPrice(-500);  // blocked by validation
laptop.setPrice(52000); // allowed
console.log(`Price after setPrice(52000): Rs.${laptop.getPrice()}`);

// laptop.price = 100;  -> Error: 'price' is private and only accessible within class 'Product'

// ---------- 4. Access specifiers ----------
console.log("\n========== 4. ACCESS SPECIFIERS ==========");
console.log(`public    -> admin.name is readable here: ${admin.name}`);
console.log("protected -> email is used inside Admin/Customer (see displayRole), but admin.email gives an error here");
console.log("private   -> Product's price can only be changed with setPrice(), and Customer's orderCount only with placeOrder()");

// ---------- 5. Customer views products and places orders (method overloading) ----------
console.log("\n========== 5. CUSTOMER ORDERS (METHOD OVERLOADING) ==========");
customer1.viewProducts();

console.log("\nFormat 1: placeOrder(productName)");
const order1 = customer1.placeOrder("Laptop");

console.log("\nFormat 2: placeOrder(productName, quantity)");
const order2 = customer1.placeOrder("Wireless Headphones", 2);

console.log("\nFormat 3: placeOrder(productName, quantity, couponCode)");
const order3 = customer2.placeOrder("Smart Watch", 3, "SAVE10");

console.log("\nOrdering a deleted product:");
const order4 = customer2.placeOrder("USB Cable", 1);

// Save successful orders in generic storage
[order1, order2, order3, order4].forEach(function (order) {
    if (order !== null) {
        orderStore.addItem(order);
    }
});

// ---------- 6. Generic storage ----------
console.log("\n========== 6. GENERIC STORAGE ==========");
console.log(`Storage<Product>  -> ${productStore.getAllItems().length} products`);
productStore.getAllItems().forEach(function (p) {
    p.displayProduct();
});

console.log(`Storage<Customer> -> ${customerStore.getAllItems().length} customers`);
customerStore.getAllItems().forEach(function (c) {
    console.log(`  ${c.userId} - ${c.name} (${c.getOrderCount()} orders)`);
});

console.log(`Storage<Order>    -> ${orderStore.getAllItems().length} orders`);
orderStore.getAllItems().forEach(function (o) {
    console.log(`  ${o.orderId} | ${o.customerName} | ${o.productName} x${o.quantity} | Rs.${o.total}`);
});

// ---------- 7. ShoppingUtils namespace ----------
console.log("\n========== 7. SHOPPING UTILS (NAMESPACE) ==========");
const discount = ShoppingUtils.calculateDiscount(10000, "SAVE20");
console.log(`calculateDiscount(10000, "SAVE20") = Rs.${discount}`);
console.log(`calculateTotal(5000, 2, ${discount}) = Rs.${ShoppingUtils.calculateTotal(5000, 2, discount)}`);
console.log(`generateOrderId() = ${ShoppingUtils.generateOrderId()}`);

let grandTotal = 0;
orderStore.getAllItems().forEach(function (o) {
    grandTotal += o.total;
});
console.log(`Grand total of all orders: Rs.${grandTotal}`);
