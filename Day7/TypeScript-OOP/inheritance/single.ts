// ================= SINGLE INHERITANCE =================
// One child class extends one parent class.
// Person (parent) <- Student (child)

export {}; // makes this file a module so class names don't clash with other files

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayPerson(): void {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}

class Student extends Person {
    rollNo: number;
    course: string;

    constructor(name: string, age: number, rollNo: number, course: string) {
        super(name, age); // call the parent constructor
        this.rollNo = rollNo;
        this.course = course;
    }

    attendClass(): void {
        console.log(`${this.name} (Roll No: ${this.rollNo}) is attending the ${this.course} class.`);
    }
}

// ================= OBJECTS =================
console.log("===== Single Inheritance =====");

const student = new Student("Ravi", 20, 101, "Computer Science");
student.displayPerson(); // inherited from Person
student.attendClass();   // Student's own method
