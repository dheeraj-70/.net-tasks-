// ================= INHERITANCE + METHOD OVERLOADING: Customer =================

import { User } from "./User";
import { Product } from "./Product";
import { Storage } from "../generics/Storage";
import { Order } from "../interfaces/Order";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Customer extends User {
    private productStore: Storage<Product>;
    private orderCount: number = 0; // private: only Customer can change it

    constructor(userId: number, name: string, email: string, productStore: Storage<Product>) {
        super(userId, name, email);
        this.productStore = productStore;
    }

    // Customer's own version of the abstract method
    displayRole(): void {
        console.log(`${this.name} is a CUSTOMER (${this.email}). Can view products and place orders.`);
    }

    viewProducts(): void {
        console.log(`${this.name} is viewing products:`);
        this.productStore.getAllItems().forEach(function (product) {
            product.displayProduct();
        });
    }

    public getOrderCount(): number {
        return this.orderCount;
    }

    // ---------- Method Overloading ----------
    // 1. Overload signatures (no body)
    placeOrder(productName: string): Order | null;
    placeOrder(productName: string, quantity: number): Order | null;
    placeOrder(productName: string, quantity: number, couponCode: string): Order | null;

    // 2. One implementation that handles all three
    placeOrder(productName: string, quantity: number = 1, couponCode: string = ""): Order | null {
        const product = this.productStore.getAllItems().find(function (p) {
            return p.getProductName() === productName;
        });

        if (product === undefined) {
            console.log(`Order failed: "${productName}" is not available.`);
            return null;
        }

        const amount = product.getPrice() * quantity;
        const discount = ShoppingUtils.calculateDiscount(amount, couponCode);
        const total = ShoppingUtils.calculateTotal(product.getPrice(), quantity, discount);

        const order: Order = {
            orderId: ShoppingUtils.generateOrderId(),
            customerName: this.name,
            productName: productName,
            quantity: quantity,
            couponCode: couponCode,
            discount: discount,
            total: total
        };

        this.orderCount++;

        console.log(`Order ${order.orderId} placed by ${this.name}`);
        console.log(`  Product : ${productName}`);
        console.log(`  Quantity: ${quantity}`);
        if (couponCode !== "") {
            console.log(`  Coupon  : ${couponCode} (discount Rs.${discount})`);
        }
        console.log(`  Total   : Rs.${total}`);

        return order;
    }
}
