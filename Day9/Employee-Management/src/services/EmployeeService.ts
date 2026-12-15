// ================= MODULE: EmployeeService =================
// Named export: EmployeeService class (all employee operations)

import Employee, { EmployeeStatus } from "../models/Employee";
import { Department } from "../models/Department";
import { LogMethod } from "../decorators/LogMethod";
import { validateRequired } from "../decorators/Required";

// ---------- Object type alias (used as a return type) ----------
export type SalaryReport = {
    totalEmployees: number;
    totalSalary: number;
    averageSalary: number;
    highestPaid: string;
};

export class EmployeeService {
    private employees: Employee[] = [];

    @LogMethod
    addEmployee(employee: Employee, department?: Department): boolean {
        // Property decorator validation (@Required)
        if (!validateRequired(employee)) {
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

    @LogMethod
    updateSalary(employeeId: number, newSalary: number): boolean {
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

    @LogMethod
    removeEmployee(employeeId: number, department?: Department): boolean {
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
    findEmployee(key: number | string): Employee | undefined {
        return this.employees.find(function (e) {
            if (typeof key === "number") {
                return e.id === key;
            }
            return e.name.toLowerCase() === key.toLowerCase();
        });
    }

    updateStatus(employeeId: number, status: EmployeeStatus): void {
        const employee = this.findEmployee(employeeId);
        if (employee) {
            employee.status = status;
            console.log(`${employee.name}'s status changed to "${status}".`);
        }
    }

    getAllEmployees(): Employee[] {
        return this.employees;
    }

    listEmployees(): void {
        this.employees.forEach(function (e) {
            console.log("  " + e.getDetails());
        });
    }

    // Returns an object of type SalaryReport
    getSalaryReport(): SalaryReport {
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
