// ================= MODULE: Department =================
// Named export: Department class

import Employee from "./Employee"; // default import

export class Department {
    departmentId: number;
    name: string;
    location: string;
    private members: Employee[] = []; // array of Employee objects

    constructor(departmentId: number, name: string, location: string) {
        this.departmentId = departmentId;
        this.name = name;
        this.location = location;
    }

    addMember(employee: Employee): void {
        this.members.push(employee);
    }

    removeMember(employeeId: number): void {
        this.members = this.members.filter(function (e) {
            return e.id !== employeeId;
        });
    }

    getMemberCount(): number {
        return this.members.length;
    }

    display(): void {
        const names = this.members.map(function (e) {
            return e.name;
        });
        console.log(`  ${this.name} (${this.location}) - ${this.getMemberCount()} members: ${names.join(", ") || "none"}`);
    }
}
