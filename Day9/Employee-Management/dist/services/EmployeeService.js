"use strict";
// ================= MODULE: EmployeeService =================
// Named export: EmployeeService class (all employee operations)
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const LogMethod_1 = require("../decorators/LogMethod");
const Required_1 = require("../decorators/Required");
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee, department) {
        // Property decorator validation (@Required)
        if (!(0, Required_1.validateRequired)(employee)) {
            console.log(`Employee NOT added. Please fill all required fields.`);
            return false;
        }
        if (this.findEmployee(employee.id)) {
            console.log(`Employee NOT added. ID ${employee.id} already exists.`);
            return false;
        }
        this.employees.push(employee);
        if (department) {
            department.addMember(employee);
        }
        const deptName = department ? department.name : "no department";
        console.log(`Added ${employee.name} to ${deptName}.`);
        return true;
    }
    updateSalary(employeeId, newSalary) {
        const employee = this.findEmployee(employeeId);
        if (!employee) {
            console.log(`Employee with ID ${employeeId} not found.`);
            return false;
        }
        if (newSalary <= 0) {
            console.log(`Invalid salary: ${newSalary}. Salary must be greater than 0.`);
            return false;
        }
        const oldSalary = employee.salary;
        employee.salary = newSalary;
        console.log(`${employee.name}'s salary updated from Rs.${oldSalary} to Rs.${newSalary}.`);
        return true;
    }
    removeEmployee(employeeId, department) {
        const employee = this.findEmployee(employeeId);
        if (!employee) {
            console.log(`Employee with ID ${employeeId} not found.`);
            return false;
        }
        employee.status = "Resigned";
        this.employees = this.employees.filter(function (e) {
            return e.id !== employeeId;
        });
        if (department) {
            department.removeMember(employeeId);
        }
        console.log(`${employee.name} has been removed.`);
        return true;
    }
    // Union type parameter: search by ID (number) or name (string)
    findEmployee(key) {
        return this.employees.find(function (e) {
            if (typeof key === "number") {
                return e.id === key;
            }
            return e.name.toLowerCase() === key.toLowerCase();
        });
    }
    updateStatus(employeeId, status) {
        const employee = this.findEmployee(employeeId);
        if (employee) {
            employee.status = status;
            console.log(`${employee.name}'s status changed to "${status}".`);
        }
    }
    getAllEmployees() {
        return this.employees;
    }
    listEmployees() {
        this.employees.forEach(function (e) {
            console.log("  " + e.getDetails());
        });
    }
    // Returns an object of type SalaryReport
    getSalaryReport() {
        let total = 0;
        let highest = this.employees[0];
        this.employees.forEach(function (e) {
            total += e.salary;
            if (e.salary > highest.salary) {
                highest = e;
            }
        });
        return {
            totalEmployees: this.employees.length,
            totalSalary: total,
            averageSalary: Math.round(total / this.employees.length),
            highestPaid: highest.name
        };
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "removeEmployee", null);
