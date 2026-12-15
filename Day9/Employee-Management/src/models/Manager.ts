// ================= MODULE: Manager =================
// Default export: Manager class (extends Employee)

import Employee, { EmployeeDetails } from "./Employee"; // default + named import

export default class Manager extends Employee {
    teamSize: number;
    managedDepartment: string;

    constructor(details: EmployeeDetails, teamSize: number, managedDepartment: string) {
        super(details);
        this.teamSize = teamSize;
        this.managedDepartment = managedDepartment;
    }

    override getRole(): string {
        return "Manager";
    }

    approveLeave(employee: Employee): void {
        employee.status = "On Leave";
        console.log(`${this.name} (Manager, ${this.managedDepartment}) approved leave for ${employee.name}.`);
    }
}
