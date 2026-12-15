# Employee Management Application (TypeScript)

An employee management app that shows TypeScript modules, types, project configuration (`tsconfig.json`) and all three decorator types: class, method and property.

## Project Setup (steps used)
```bash
npm init -y
npm install typescript --save-dev
npx tsc --init
```
Then these options were set in `tsconfig.json`: `rootDir`, `outDir`, `target`, `module`, `strict` and `experimentalDecorators`.

## How to Run
```bash
npm install
npx tsc
node dist/main.js
```
`npx tsc` compiles everything in `src/` into `dist/`, and `node dist/main.js` runs the app.

## Project Structure
```
Employee-Management/
├── src/
│   ├── models/
│   │   ├── Employee.ts        @LogClass, @Required (default export + named types)
│   │   ├── Department.ts      named export
│   │   └── Manager.ts         default export, extends Employee
│   ├── services/
│   │   └── EmployeeService.ts @LogMethod on addEmployee, updateSalary, removeEmployee
│   ├── decorators/
│   │   ├── LogClass.ts
│   │   ├── LogMethod.ts
│   │   └── Required.ts
│   └── main.ts
├── dist/                      compiled JavaScript
├── package.json
└── tsconfig.json
```

## Concepts

| Concept | Where |
| --- | --- |
| Named export / import | `Department`, `EmployeeService`, `EmployeeStatus`, `Address`, `SalaryReport` |
| Default export / import | `Employee`, `Manager` |
| Importing from several modules | `main.ts` |
| Primitive types | `companyName: string`, `foundedYear: number`, `isHiring: boolean` |
| Arrays | `skills: string[]`, `Department[]`, `Employee[]` |
| Objects | `Address` objects, `SalaryReport` returned by `getSalaryReport()` |
| Interfaces | `Address`, `EmployeeDetails` |
| Type aliases | `EmployeeId`, `EmployeeStatus`, `SalaryReport` |
| Union types | `EmployeeStatus = "Active" \| "On Leave" \| "Resigned"`, `findEmployee(key: number \| string)` |
| Optional properties | `pincode?`, `address?`, `phone?` |
| Parameter and return types | every method, e.g. `updateSalary(employeeId: number, newSalary: number): boolean` |
| Class decorator | `@LogClass` on `Employee` prints the class name when the class is decorated |
| Method decorator | `@LogMethod` prints the method name and arguments each time it runs |
| Property decorator | `@Required` on `id`, `name` and `email`; `validateRequired()` rejects an employee with missing values |
