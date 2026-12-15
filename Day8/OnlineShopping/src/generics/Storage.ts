// ================= GENERICS: Storage<T> =================
// One class that can store ANY type of data.
// Storage<Product>, Storage<Customer>, Storage<Order> all use the same code.

export class Storage<T> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    getItem(index: number): T {
        return this.items[index];
    }

    getAllItems(): T[] {
        return this.items;
    }

    // Extra helper used by Admin.deleteProduct()
    removeItem(index: number): void {
        this.items.splice(index, 1);
    }
}
