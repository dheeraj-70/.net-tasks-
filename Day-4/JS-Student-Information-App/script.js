// This function prints in the console and also on the web page
var outputDiv = document.getElementById("output");

function show(text) {
    console.log(text);
    outputDiv.innerHTML += text + "<br>";
}

function heading(title) {
    console.log("---------- " + title + " ----------");
    outputDiv.innerHTML += "<h2>" + title + "</h2>";
}


// ================= 1. TOKENS =================
heading("1. JavaScript Tokens");

// keywords: let, const, var, function, if, else
// identifiers: studentName, studentAge (names given by us)
// literals: "Ravi" (string), 21 (number), true (boolean)
// operators: =, +, >
// separators: ; , ( ) { }
let studentName = "Ravi";
let studentAge = 21;
let isPassed = true;

show("Identifier studentName = " + studentName);
show("Literal age = " + studentAge);

// operator example
let nextYearAge = studentAge + 1;
show("Age next year (+ operator) = " + nextYearAge);

if (studentAge > 18) {
    show(studentName + " is an adult");
} else {
    show(studentName + " is a minor");
}

/* This is a multi line comment.
   Comments are ignored by JavaScript */


// ================= 2. VARIABLES =================
heading("2. Variables");

// var - can be reassigned and redeclared
var course = "HTML";
show("var course = " + course);
course = "CSS";                 // reassignment
show("var reassigned = " + course);
var course = "JavaScript";      // redeclaration is allowed
show("var redeclared = " + course);

// let - can be reassigned but cannot be redeclared
let city = "Hyderabad";
show("let city = " + city);
city = "Vijayawada";            // reassignment
show("let reassigned = " + city);
// let city = "Chennai";        // error: city is already declared

// const - cannot be reassigned or redeclared
const college = "Gudlavalleru Engineering College";
show("const college = " + college);
try {
    college = "Another College";    // this will give an error
} catch (error) {
    show("const reassign error: " + error.message);
}

// scope difference
if (true) {
    var varInside = "var is function scoped";
    let letInside = "let is block scoped";
}
show(varInside);
show("typeof letInside outside block = " + typeof letInside);


// ================= 3. HOISTING =================
heading("3. Hoisting");

// var hoisting - variable is moved to top and its value is undefined
show("Before declaration, hoistedVar = " + hoistedVar);
var hoistedVar = 10;
show("After declaration, hoistedVar = " + hoistedVar);

// let hoisting - it is hoisted but cannot be used before declaration
try {
    show(hoistedLet);
} catch (error) {
    show("let error: " + error.message);
}
let hoistedLet = 20;
show("After declaration, hoistedLet = " + hoistedLet);

// const hoisting - same as let
try {
    show(hoistedConst);
} catch (error) {
    show("const error: " + error.message);
}
const hoistedConst = 30;
show("After declaration, hoistedConst = " + hoistedConst);

// function hoisting - function can be called before it is written
show(welcomeStudent("Priya"));

function welcomeStudent(name) {
    return "Welcome " + name;
}


// ================= 4. DATA TYPES =================
heading("4. Data Types");

let rollNumber = 101;                           // Number
let fullName = "Anil Kumar";                    // String
let hasPaidFees = true;                         // Boolean
let address;                                    // Undefined
let mentor = null;                              // Null
let bigId = 123456789012345678901234567890n;    // BigInt
let studentId = Symbol("id");                   // Symbol
let studentObject = {                           // Object
    name: "Anil Kumar",
    roll: 101,
    branch: "CSE"
};

show("rollNumber = " + rollNumber + " -> " + typeof rollNumber);
show("fullName = " + fullName + " -> " + typeof fullName);
show("hasPaidFees = " + hasPaidFees + " -> " + typeof hasPaidFees);
show("address = " + address + " -> " + typeof address);
show("mentor = " + mentor + " -> " + typeof mentor + " (this is a known JavaScript bug, null shows as object)");
show("bigId = " + bigId + " -> " + typeof bigId);
show("studentId = " + studentId.toString() + " -> " + typeof studentId);
show("studentObject = " + JSON.stringify(studentObject) + " -> " + typeof studentObject);


// ================= 5. ARRAYS =================
heading("5. Arrays");

let students = ["Ravi", "Priya", "Anil", "Sneha", "Kiran", "Divya", "Arjun", "Meena", "Suresh", "Lakshmi"];
show("Original array: " + students);

// push() - adds an element at the end
students.push("Rahul");
show("push('Rahul'): " + students);

// pop() - removes the last element
let removedLast = students.pop();
show("pop() removed " + removedLast + ": " + students);

// shift() - removes the first element
let removedFirst = students.shift();
show("shift() removed " + removedFirst + ": " + students);

// unshift() - adds an element at the start
students.unshift("Ravi");
show("unshift('Ravi'): " + students);

// slice() - copies a part of the array, original array is not changed
let firstThree = students.slice(0, 3);
show("slice(0, 3): " + firstThree);
show("Original after slice: " + students);

// splice() - removes or adds elements, original array is changed
let removed = students.splice(2, 2);
show("splice(2, 2) removed " + removed + ": " + students);
students.splice(2, 0, "Anil", "Sneha");
show("splice(2, 0, 'Anil', 'Sneha') added back: " + students);

// indexOf() - gives the position of an element
show("indexOf('Kiran') = " + students.indexOf("Kiran"));
show("indexOf('Rohan') = " + students.indexOf("Rohan") + " (-1 means not found)");

// includes() - checks if the element is present
show("includes('Priya') = " + students.includes("Priya"));
show("includes('Rohan') = " + students.includes("Rohan"));

// join() - makes a string from the array
show("join(' | ') = " + students.join(" | "));

// concat() - joins two arrays
let newStudents = ["Varun", "Pooja"];
let allStudents = students.concat(newStudents);
show("concat: " + allStudents);

// reverse() - reverses the array (original array is changed)
let reversed = allStudents.slice().reverse();
show("reverse: " + reversed);

// sort() - sorts the array in alphabetical order
let sorted = allStudents.slice().sort();
show("sort: " + sorted);

// forEach() - runs a function for each element
show("forEach:");
allStudents.forEach(function (student, index) {
    show((index + 1) + ". " + student);
});

// map() - creates a new array after changing each element
let upperNames = allStudents.map(function (student) {
    return student.toUpperCase();
});
show("map (uppercase): " + upperNames);

// filter() - creates a new array of elements that match a condition
let longNames = allStudents.filter(function (student) {
    return student.length > 5;
});
show("filter (name length > 5): " + longNames);

// find() - gives the first element that matches a condition
let found = allStudents.find(function (student) {
    return student.startsWith("S");
});
show("find (starts with S): " + found);
