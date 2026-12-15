// ================= INTERFACE: Order =================
// The shape of an order placed by a customer.

export interface Order {
    orderId: string;
    customerName: string;
    productName: string;
    quantity: number;
    couponCode: string;
    discount: number;
    total: number;
}
