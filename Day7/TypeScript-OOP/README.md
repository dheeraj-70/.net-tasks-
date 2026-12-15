# TypeScript – Inheritance & Polymorphism

Every class diagram from the assignment, written as TypeScript classes and interfaces. No external libraries are used.

## Project Structure
```
TypeScript-OOP/
├── inheritance/
│   ├── single.ts          Person -> Student
│   ├── multilevel.ts      Person -> Student -> GraduateStudent
│   ├── hierarchical.ts    BankAccount -> SavingsAccount, CurrentAccount
│   ├── multiple.ts        SmartPhone (Camera, MusicPlayer), Payment (Printable, Refundable)
│   └── hybrid.ts          University Management System, E-Commerce Application
├── polymorphism/
│   └── method-overriding.ts   Online Payment App, Food Delivery App
├── tsconfig.json
└── README.md
```

## How to Run

1. Install TypeScript once (needs Node.js):
   ```bash
   npm install -g typescript
   ```
2. Inside the `TypeScript-OOP` folder, compile all files:
   ```bash
   tsc
   ```
   The JavaScript output goes into the `dist` folder.
3. Run any program with Node.js:
   ```bash
   node dist/inheritance/single.js
   node dist/inheritance/multilevel.js
   node dist/inheritance/hierarchical.js
   node dist/inheritance/multiple.js
   node dist/inheritance/hybrid.js
   node dist/polymorphism/method-overriding.js
   ```

## Concepts Used

| Concept | Where |
| --- | --- |
| Classes, objects, constructors, properties, methods | all files |
| `extends` | single, multilevel, hierarchical, hybrid, method-overriding |
| `super()` | every child class constructor |
| `interface` and `implements` | multiple.ts (Camera, MusicPlayer, Printable, Refundable), hybrid.ts (Researcher, Payable) |
| Multiple inheritance using interfaces | multiple.ts, hybrid.ts |
| Method overriding (`override`) | method-overriding.ts |
| Runtime polymorphism | `Customer.makePayment(payment)` and `Customer.placeOrder(restaurant)` call the child class's version at runtime |

**Note:** TypeScript classes can extend only one class, so multiple inheritance is done by implementing more than one interface.
