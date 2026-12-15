// ================= RUNTIME POLYMORPHISM (METHOD OVERRIDING) =================
// Child classes override the parent's method.
// The method that runs is decided at runtime by the object's real type.

export {}; // makes this file a module so class names don't clash with other files

// Both diagrams have a class named "Customer", so each diagram
// is kept inside its own namespace to avoid a name clash.

// ---------- 1. Online Payment Application ----------
namespace OnlinePaymentApp {

    export class Payment {
        amount: number;

        constructor(amount: number) {
            this.amount = amount;
        }

        pay(): void {
            console.log(`Paying Rs.${this.amount}...`);
        }
    }

    export class UPI extends Payment {
        upiId: string;

        constructor(amount: number, upiId: string) {
            super(amount);
            this.upiId = upiId;
        }

        override pay(): void {
            console.log(`Paid Rs.${this.amount} using UPI (${this.upiId}).`);
        }
    }

    export class CreditCard extends Payment {
        cardNumber: number;

        constructor(amount: number, cardNumber: number) {
            super(amount);
            this.cardNumber = cardNumber;
        }

        override pay(): void {
            const lastFour = String(this.cardNumber).slice(-4);
            console.log(`Paid Rs.${this.amount} using Credit Card ending in ${lastFour}.`);
        }
    }

    export class NetBanking extends Payment {
        bankName: string;

        constructor(amount: number, bankName: string) {
            super(amount);
            this.bankName = bankName;
        }

        override pay(): void {
            console.log(`Paid Rs.${this.amount} using Net Banking (${this.bankName}).`);
        }
    }

    export class Customer {
        customerId: number;
        name: string;

        constructor(customerId: number, name: string) {
            this.customerId = customerId;
            this.name = name;
        }

        // Accepts ANY Payment. Which pay() runs depends on the object passed in.
        makePayment(payment: Payment): void {
            console.log(`${this.name} (ID: ${this.customerId}) is making a payment:`);
            payment.pay();
        }
    }
}

// ---------- 2. Food Delivery Application (Swiggy / Zomato) ----------
namespace FoodDeliveryApp {

    export class Restaurant {
        restaurantName: string;

        constructor(restaurantName: string) {
            this.restaurantName = restaurantName;
        }

        prepareFood(): void {
            console.log(`${this.restaurantName} is preparing food.`);
        }
    }

    export class PizzaRestaurant extends Restaurant {
        pizzaType: string;

        constructor(restaurantName: string, pizzaType: string) {
            super(restaurantName);
            this.pizzaType = pizzaType;
        }

        override prepareFood(): void {
            console.log(`${this.restaurantName} is baking a ${this.pizzaType} pizza.`);
        }
    }

    export class BiryaniRestaurant extends Restaurant {
        biryaniType: string;

        constructor(restaurantName: string, biryaniType: string) {
            super(restaurantName);
            this.biryaniType = biryaniType;
        }

        override prepareFood(): void {
            console.log(`${this.restaurantName} is cooking ${this.biryaniType} biryani.`);
        }
    }

    export class BurgerRestaurant extends Restaurant {
        burgerType: string;

        constructor(restaurantName: string, burgerType: string) {
            super(restaurantName);
            this.burgerType = burgerType;
        }

        override prepareFood(): void {
            console.log(`${this.restaurantName} is grilling a ${this.burgerType} burger.`);
        }
    }

    export class Customer {
        customerId: number;
        name: string;

        constructor(customerId: number, name: string) {
            this.customerId = customerId;
            this.name = name;
        }

        // Accepts ANY Restaurant. Which prepareFood() runs is decided at runtime.
        placeOrder(restaurant: Restaurant): void {
            console.log(`${this.name} (ID: ${this.customerId}) placed an order:`);
            restaurant.prepareFood();
        }
    }
}

// ================= OBJECTS =================
console.log("===== Runtime Polymorphism (Method Overriding) =====");

console.log("1. Online Payment Application");
const customer = new OnlinePaymentApp.Customer(1, "Rahul");

// The array type is the parent (Payment), but each object is a different child class
const payments: OnlinePaymentApp.Payment[] = [
    new OnlinePaymentApp.UPI(499, "rahul@okaxis"),
    new OnlinePaymentApp.CreditCard(1299, 4111222233334444),
    new OnlinePaymentApp.NetBanking(2500, "SBI")
];

payments.forEach(function (payment) {
    customer.makePayment(payment); // the correct pay() is chosen at runtime
});

console.log("---");
console.log("2. Food Delivery Application (Swiggy / Zomato)");
const foodCustomer = new FoodDeliveryApp.Customer(2, "Sneha");

const restaurants: FoodDeliveryApp.Restaurant[] = [
    new FoodDeliveryApp.PizzaRestaurant("Pizza Hut", "Margherita"),
    new FoodDeliveryApp.BiryaniRestaurant("Paradise", "Hyderabadi Chicken"),
    new FoodDeliveryApp.BurgerRestaurant("Burger King", "Veg Whopper")
];

restaurants.forEach(function (restaurant) {
    foodCustomer.placeOrder(restaurant); // the correct prepareFood() is chosen at runtime
});
