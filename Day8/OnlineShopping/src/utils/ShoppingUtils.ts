// ================= NAMESPACE: ShoppingUtils =================
// Groups helper functions under one name: ShoppingUtils.calculateTotal(), etc.

export namespace ShoppingUtils {
    let orderCounter = 1000;

    // Returns the discount amount for a coupon code
    export function calculateDiscount(amount: number, couponCode: string): number {
        if (couponCode === "SAVE10") {
            return (amount * 10) / 100;
        } else if (couponCode === "SAVE20") {
            return (amount * 20) / 100;
        }
        return 0; // no coupon or invalid coupon
    }

    // Returns the final amount after discount
    export function calculateTotal(price: number, quantity: number, discount: number): number {
        return price * quantity - discount;
    }

    // Returns a new order ID like ORD1001, ORD1002...
    export function generateOrderId(): string {
        orderCounter++;
        return "ORD" + orderCounter;
    }
}
