# Student App (Angular)

A student portal built with Angular. It has three components: **Header**, **Home** and **Footer**.

## Features
- **Header**: app name, college name and navigation links (`routerLink`, `routerLinkActive`)
- **Home**:
  - summary cards for total students, average marks and top student
  - a student table with grades calculated from marks
  - search by name or course (two-way binding with `[(ngModel)]`)
  - an Add Student form with validation messages
  - a Delete button for each student
- **Footer**: copyright with the current year

## Angular Concepts Used
| Concept | Where |
| --- | --- |
| Standalone components | `Header`, `Home`, `Footer`, `App` |
| Routing | `app.routes.ts`, `<router-outlet>` |
| Interpolation `{{ }}` | all templates |
| Property binding `[ ]` | `[class.fail]`, `[value]`, `[routerLinkActiveOptions]` |
| Event binding `( )` | `(click)`, `(ngSubmit)` |
| Two-way binding `[(ngModel)]` | search box and form fields |
| Control flow `@for` / `@if` / `@else` | student table, course dropdown, messages |
| Interface | `Student` in `home.ts` |
| Getters | `filteredStudents`, `averageMarks`, `topStudent` |

## How to Run
```bash
npm install
ng serve
```
Then open `http://localhost:4200/`.

Other commands:
```bash
ng build                # production build in dist/
ng test --watch=false   # run unit tests
```
