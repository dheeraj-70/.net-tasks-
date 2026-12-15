// ================= INTERFACE: ProductOperations =================
// Any class that implements this interface must have these three methods.

import { Product } from "../models/Product";

export interface ProductOperations {
    addProduct(product: Product): void;
    updateProduct(productId: number, newName: string, newPrice: number): void;
    deleteProduct(productId: number): void;
}
