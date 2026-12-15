import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

// Shape of one student
export interface Student {
  id: number;
  name: string;
  course: string;
  marks: number;
}

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // Student data
  students: Student[] = [
    { id: 1, name: 'Arjun Sharma', course: 'Computer Science', marks: 88 },
    { id: 2, name: 'Sneha Reddy', course: 'Electronics', marks: 92 },
    { id: 3, name: 'Rahul Verma', course: 'Mechanical', marks: 67 },
    { id: 4, name: 'Priya Nair', course: 'Computer Science', marks: 79 },
    { id: 5, name: 'Kiran Kumar', course: 'Civil', marks: 45 },
  ];

  courses: string[] = ['Computer Science', 'Electronics', 'Mechanical', 'Civil'];

  // Search box (two-way binding with ngModel)
  searchText: string = '';

  // Add student form fields
  newName: string = '';
  newCourse: string = '';
  newMarks: number | null = null;
  message: string = '';
  isError: boolean = false;

  // Students that match the search text
  get filteredStudents(): Student[] {
    const text = this.searchText.trim().toLowerCase();
    return this.students.filter(
      (s) => s.name.toLowerCase().includes(text) || s.course.toLowerCase().includes(text)
    );
  }

  get averageMarks(): number {
    if (this.students.length === 0) return 0;
    const total = this.students.reduce((sum, s) => sum + s.marks, 0);
    return Math.round(total / this.students.length);
  }

  get topStudent(): string {
    if (this.students.length === 0) return '-';
    let top = this.students[0];
    for (const s of this.students) {
      if (s.marks > top.marks) top = s;
    }
    return top.name;
  }

  getGrade(marks: number): string {
    if (marks >= 90) return 'A+';
    if (marks >= 75) return 'A';
    if (marks >= 60) return 'B';
    if (marks >= 50) return 'C';
    return 'F';
  }

  addStudent(): void {
    if (this.newName.trim() === '' || this.newCourse === '' || this.newMarks === null) {
      this.showMessage('Please fill in name, course and marks.', true);
      return;
    }
    if (this.newMarks < 0 || this.newMarks > 100) {
      this.showMessage('Marks must be between 0 and 100.', true);
      return;
    }

    const nextId = this.students.length > 0 ? Math.max(...this.students.map((s) => s.id)) + 1 : 1;

    this.students.push({
      id: nextId,
      name: this.newName.trim(),
      course: this.newCourse,
      marks: this.newMarks,
    });

    this.showMessage(`${this.newName.trim()} added successfully!`, false);
    this.newName = '';
    this.newCourse = '';
    this.newMarks = null;
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter((s) => s.id !== id);
  }

  private showMessage(text: string, isError: boolean): void {
    this.message = text;
    this.isError = isError;
  }
}
