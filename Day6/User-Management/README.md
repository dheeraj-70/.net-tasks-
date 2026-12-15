# User Management Dashboard (DummyJSON API)

A user management dashboard built with **HTML, CSS and Vanilla JavaScript**. It fetches users from the [DummyJSON Users API](https://dummyjson.com/users) using the Fetch API.

## How to Run
Open `index.html` in a browser (or use the VS Code Live Server extension). An internet connection is needed for the API.

## Features
- **Fetch API** with `async` / `await`, `response.json()` and the `users` array
- **User cards** showing ID, profile image, first and last name, age, gender, email, phone, address and company
- **Search** by first name or last name, with a "No users found" message
- **Filters**: gender (male/female), age (above 30 / 30 and below), company department
- **Sorting**: first name A–Z / Z–A, age ascending / descending
- **Pagination**: 10 users per page with Previous / Next buttons and the current page number
- **Error handling**: loading message, `try...catch`, checks `response.ok`, error message if the API is down
- **Bonus**: View Details modal, Refresh button, total users count, gender-wise count, department-wise count

## How Pagination Works
- With no search or filter, each page is loaded from the API using `?limit=10&skip=...` (sorting uses `&sortBy=...&order=...`).
- With a search or filter, the app filters the full user list (loaded once with `?limit=0`) and shows 10 results per page.

## Project Structure
```
User-Management/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```
