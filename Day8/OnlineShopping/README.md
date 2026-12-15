# Online Shopping Management System (TypeScript)

An online shopping app written in TypeScript. It shows abstraction, inheritance, interfaces, encapsulation, method overloading, access specifiers, generics, namespaces and modules.

## How to Run
Inside the `OnlineShopping` folder:
```bash
npm install
npm start
```
`npm start` compiles the TypeScript with `tsc` into `dist/` and runs `dist/main.js` with Node.js.

## Project Structure
```
OnlineShopping/
├── src/
│   ├── models/
│   │   ├── User.ts          abstract class User
│   │   ├── Customer.ts      Customer extends User, overloaded placeOrder()
│   │   ├── Admin.ts         Admin extends User implements ProductOperations
│   │   └── Product.ts       private properties + getters/setters
│   ├── interfaces/
│   │   ├── ProductOperations.ts
│   │   └── Order.ts
│   ├── generics/
│   │   └── Storage.ts       Storage<T>
│   ├── utils/
│   │   └── ShoppingUtils.ts namespace ShoppingUtils
│   └── main.ts
├── tsconfig.json
└── package.json
```

## Concepts

| Concept | Where |
| --- | --- |
| Abstract class and abstract method | `User` with `displayRole()` |
| Inheritance | `Customer` and `Admin` extend `User` |
| Interface | `Admin` implements `ProductOperations` |
| Encapsulation | `Product` has private fields and public getters/setters; a negative price is rejected |
| Method overloading | `Customer.placeOrder()` with 1, 2 or 3 arguments |
| Access specifiers | `public` name/userId, `protected` email, `private` product fields and `orderCount` |
| Generics | `Storage<Product>`, `Storage<Customer>`, `Storage<Order>` |
| Namespace | `ShoppingUtils.calculateDiscount()`, `calculateTotal()`, `generateOrderId()` |
| Modules | every file uses `export`, and `main.ts` uses `import` |

Coupon codes: `SAVE10` gives 10% off and `SAVE20` gives 20% off.
