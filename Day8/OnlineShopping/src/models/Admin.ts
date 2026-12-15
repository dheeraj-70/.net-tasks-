// ================= INHERITANCE + INTERFACE: Admin =================
// Admin extends User (inheritance) and implements ProductOperations (interface).

import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";
import { Storage } from "../generics/Storage";

export class Admin extends User implements ProductOperations {
    private productStore: Storage<Product>; // private: only Admin can use it directly

    constructor(userId: number, name: string, email: string, productStore: Storage<Product>) {
        super(userId, name, email);
        this.productStore = productStore;
    }

    // Admin's own version of the abstract method
    displayRole(): void {
        // email is protected in User, so the child class can use it
        console.log(`${this.name} is an ADMIN (${this.email}). Can add, update and delete products.`);
    }

    addProduct(product: Product): void {
        this.productStore.addItem(product);
        console.log(`Admin added: ${product.getProductName()} (Rs.${product.getPrice()})`);
    }

    updateProduct(productId: number, newName: string, newPrice: number): void {
        const product = this.findProduct(productId);
        if (product === undefined) {
            console.log(`Update failed: product ${productId} not found.`);
            return;
        }
        product.setProductName(newName);
        product.setPrice(newPrice); // setter blocks negative prices
        console.log(`Admin updated product ${productId}: ${product.getProductName()} - Rs.${product.getPrice()}`);
    }

    deleteProduct(productId: number): void {
        const products = this.productStore.getAllItems();
        for (let i = 0; i < products.length; i++) {
            if (products[i].getProductId() === productId) {
                console.log(`Admin deleted: ${products[i].getProductName()}`);
                this.productStore.removeItem(i);
                return;
            }
        }
        console.log(`Delete failed: product ${productId} not found.`);
    }

    // private: helper used only inside Admin
    private findProduct(productId: number): Product | undefined {
        return this.productStore.getAllItems().find(function (p) {
            return p.getProductId() === productId;
        });
    }
}
