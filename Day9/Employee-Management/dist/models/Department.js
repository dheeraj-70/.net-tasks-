"use strict";
// ================= MODULE: Department =================
// Named export: Department class
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(departmentId, name, location) {
        this.members = []; // array of Employee objects
        this.departmentId = departmentId;
        this.name = name;
        this.location = location;
    }
    addMember(employee) {
        this.members.push(employee);
    }
    removeMember(employeeId) {
        this.members = this.members.filter(function (e) {
            return e.id !== employeeId;
        });
    }
    getMemberCount() {
        return this.members.length;
    }
    display() {
        const names = this.members.map(function (e) {
            return e.name;
        });
        console.log(`  ${this.name} (${this.location}) - ${this.getMemberCount()} members: ${names.join(", ") || "none"}`);
    }
}
exports.Department = Department;
