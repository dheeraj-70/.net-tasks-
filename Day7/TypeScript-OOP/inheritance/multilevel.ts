// ================= MULTILEVEL INHERITANCE =================
// Diagram 1: Person -> Student -> GraduateStudent
// A class extends a class that itself extends another class.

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
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }

    attendClass(): void {
        console.log(`${this.name} (Roll No: ${this.rollNo}) is attending the ${this.course} class.`);
    }
}

class GraduateStudent extends Student {
    researchTopic: string;

    constructor(name: string, age: number, rollNo: number, course: string, researchTopic: string) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }

    submitThesis(): void {
        console.log(`${this.name} submitted a thesis on "${this.researchTopic}".`);
    }

    publishPaper(): void {
        console.log(`${this.name} published a research paper on "${this.researchTopic}".`);
    }
}

// ================= OBJECTS =================
console.log("===== Multilevel Inheritance =====");

const person = new Person("Anil", 45);
person.displayPerson();

console.log("---");
const student = new Student("Ravi", 20, 101, "B.Tech CSE");
student.displayPerson();
student.attendClass();

console.log("---");
const gradStudent = new GraduateStudent("Priya", 25, 501, "M.Tech AI", "Machine Learning in Healthcare");
gradStudent.displayPerson(); // from Person
gradStudent.attendClass();   // from Student
gradStudent.submitThesis();  // own method
gradStudent.publishPaper();  // own method
