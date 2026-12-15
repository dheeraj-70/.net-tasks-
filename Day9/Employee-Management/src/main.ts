// ================= MAIN: Employee Management Application =================

// Default import + named imports from the same module
import Employee, { EmployeeStatus, Address } from "./models/Employee";
// Default import
import Manager from "./models/Manager";
// Named imports from different modules
import { Department } from "./models/Department";
import { EmployeeService, SalaryReport } from "./services/EmployeeService";

console.log("\n========== EMPLOYEE MANAGEMENT APPLICATION ==========");

// ---------- Primitive types ----------
const companyName: string = "TechNova Solutions";
const foundedYear: number = 2015;
const isHiring: boolean = true;
console.log(`Company: ${companyName} | Founded: ${foundedYear} | Hiring: ${isHiring}`);

// ---------- Departments ----------
const engineering = new Department(1, "Engineering", "Hyderabad");
const hr = new Department(2, "Human Resources", "Bengaluru");
const departments: Department[] = [engineering, hr]; // array of objects

const service = new EmployeeService();

// ---------- Object using an interface (with optional pincode) ----------
const hydAddress: Address = { city: "Hyderabad", state: "Telangana", pincode: "500081" };
const blrAddress: Address = { city: "Bengaluru", state: "Karnataka" }; // pincode left out

// ---------- Create employees ----------
console.log("\n----- Adding employees (LogMethod + Required) -----");
const emp1 = new Employee({
    id: 101,
    name: "Sai Kiran",
    email: "sai.kiran@technova.com",
    salary: 65000,
    isPermanent: true,
    skills: ["TypeScript", "Node.js"],
    address: hydAddress
});

const emp2 = new Employee({
    id: 102,
    name: "Ananya Reddy",
    email: "ananya.reddy@technova.com",
    salary: 48000,
    isPermanent: false,
    skills: ["React", "CSS"],
    phone: "9876543210"
});

const manager = new Manager(
    {
        id: 201,
        name: "Vikram Rao",
        email: "vikram.rao@technova.com",
        salary: 120000,
        isPermanent: true,
        skills: ["Leadership", "Java"],
        address: hydAddress
    },
    8,
    "Engineering"
);

const hrEmp = new Employee({
    id: 103,
    name: "Meera Das",
    email: "meera.das@technova.com",
    salary: 52000,
    isPermanent: true,
    skills: ["Recruitment", "Payroll"],
    address: blrAddress
});

service.addEmployee(emp1, engineering);
service.addEmployee(emp2, engineering);
service.addEmployee(manager, engineering);
service.addEmployee(hrEmp, hr);

// ---------- Property decorator validation (invalid employee) ----------
console.log("\n----- Required validation: missing ID, name and email -----");
const invalidEmp = new Employee({
    id: 0,
    name: "",
    email: "   ",
    salary: 30000,
    isPermanent: false,
    skills: []
});
service.addEmployee(invalidEmp, hr);

console.log("\n----- Duplicate ID -----");
service.addEmployee(emp1, engineering);

// ---------- Method decorator on updateSalary ----------
console.log("\n----- Updating salary (LogMethod) -----");
service.updateSalary(102, 55000);
service.updateSalary(101, -5000); // invalid
service.updateSalary(999, 40000); // not found

// ---------- Union type ----------
console.log("\n----- Status (union type) and manager actions -----");
const newStatus: EmployeeStatus = "Active";
service.updateStatus(103, newStatus);
manager.approveLeave(emp2);

// Union type parameter: number or string
const byId = service.findEmployee(101);
const byName = service.findEmployee("meera das");
console.log(`findEmployee(101) -> ${byId ? byId.name : "not found"}`);
console.log(`findEmployee("meera das") -> ${byName ? byName.name : "not found"}`);

// ---------- Listing ----------
console.log("\n----- All employees -----");
service.listEmployees();

console.log("\n----- Departments -----");
departments.forEach(function (d) {
    d.display();
});

// ---------- Remove an employee ----------
console.log("\n----- Removing an employee -----");
service.removeEmployee(102, engineering);
engineering.display();

// ---------- Object type returned from a function ----------
console.log("\n----- Salary report -----");
const report: SalaryReport = service.getSalaryReport();
console.log(`Total employees : ${report.totalEmployees}`);
console.log(`Total salary    : Rs.${report.totalSalary}`);
console.log(`Average salary  : Rs.${report.averageSalary}`);
console.log(`Highest paid    : ${report.highestPaid}`);
