"use strict";
// ================= MODULE: Employee =================
// Default export: the Employee class
// Named exports: types and interfaces used with it
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const LogClass_1 = require("../decorators/LogClass");
const Required_1 = require("../decorators/Required");
let Employee = class Employee {
    constructor(details) {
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
    getRole() {
        return "Employee";
    }
    // Function with a return type
    getDetails() {
        const city = this.address ? this.address.city : "Not given";
        const type = this.isPermanent ? "Permanent" : "Contract";
        return `${this.id} | ${this.name} | ${this.getRole()} | ${this.email} | Rs.${this.salary} | ${type} | ${this.status} | ${city} | Skills: ${this.skills.join(", ")}`;
    }
};
__decorate([
    Required_1.Required
], Employee.prototype, "id", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "name", void 0);
__decorate([
    Required_1.Required
], Employee.prototype, "email", void 0);
Employee = __decorate([
    LogClass_1.LogClass
], Employee);
exports.default = Employee;
