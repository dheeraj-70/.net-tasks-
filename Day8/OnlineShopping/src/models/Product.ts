// ================= ENCAPSULATION: Product =================
// All properties are private. They can only be read or changed
// through the public getter and setter methods.

export class Product {
    private productId: number;
    private productName: string;
    private price: number;

    constructor(productId: number, productName: string, price: number) {
        this.productId = productId;
        this.productName = productName;
        this.price = 0;
        this.setPrice(price); // use the setter so the price is validated
    }

    // ---------- Getters ----------
    public getProductId(): number {
        return this.productId;
    }

    public getProductName(): string {
        return this.productName;
    }

    public getPrice(): number {
        return this.price;
    }

    // ---------- Setters ----------
    public setProductName(productName: string): void {
        if (productName.trim() === "") {
            console.log("Error: Product name cannot be empty.");
            return;
        }
        this.productName = productName;
    }

    public setPrice(price: number): void {
        if (price < 0) {
            console.log(`Error: Price cannot be negative (${price}). Price not changed.`);
            return;
        }
        this.price = price;
    }

    public displayProduct(): void {
        console.log(`  [${this.productId}] ${this.productName} - Rs.${this.price}`);
    }
}
