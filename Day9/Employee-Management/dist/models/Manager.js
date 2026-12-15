"use strict";
// ================= MODULE: Manager =================
// Default export: Manager class (extends Employee)
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./Employee")); // default + named import
class Manager extends Employee_1.default {
    constructor(details, teamSize, managedDepartment) {
        super(details);
        this.teamSize = teamSize;
        this.managedDepartment = managedDepartment;
    }
    getRole() {
        return "Manager";
    }
    approveLeave(employee) {
        employee.status = "On Leave";
        console.log(`${this.name} (Manager, ${this.managedDepartment}) approved leave for ${employee.name}.`);
    }
}
exports.default = Manager;
