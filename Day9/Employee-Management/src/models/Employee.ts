// ================= MODULE: Employee =================
// Default export: the Employee class
// Named exports: types and interfaces used with it

import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

// ---------- Type aliases ----------
export type EmployeeId = number;

// ---------- Union type ----------
export type EmployeeStatus = "Active" | "On Leave" | "Resigned";

// ---------- Interface with an optional property ----------
export interface Address {
    city: string;
    state: string;
    pincode?: string; // optional
}

// ---------- Interface used to create an employee ----------
export interface EmployeeDetails {
    id: EmployeeId;
    name: string;
    email: string;
    salary: number;
    isPermanent: boolean;
    skills: string[];        // array
    address?: Address;       // optional object
    phone?: string;          // optional
}

@LogClass
export default class Employee {
    @Required
    id: EmployeeId;

    @Required
    name: string;

    @Required
    email: string;

    salary: number;             // primitive: number
    isPermanent: boolean;       // primitive: boolean
    skills: string[];           // array of strings
    status: EmployeeStatus;     // union type
    address?: Address;          // optional property
    phone?: string;             // optional property

    constructor(details: EmployeeDetails) {
        this.id = details.id;
        this.name = details.name;
        this.email = details.email;
        this.salary = details.salary;
        this.isPermanent = details.isPermanent;
        this.skills = details.skills;
        this.address = details.address;
        this.phone = details.phone;
        this.status = "Active";
    }

    getRole(): string {
        return "Employee";
    }

    // Function with a return type
    getDetails(): string {
        const city = this.address ? this.address.city : "Not given";
        const type = this.isPermanent ? "Permanent" : "Contract";
        return `${this.id} | ${this.name} | ${this.getRole()} | ${this.email} | Rs.${this.salary} | ${type} | ${this.status} | ${city} | Skills: ${this.skills.join(", ")}`;
    }
}
