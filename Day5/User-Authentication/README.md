# User Registration, Login and Home Page Application

A simple frontend app built with **HTML, CSS and Vanilla JavaScript** that shows DOM manipulation, DOM events, Local Storage and Session Storage.

## How to Run
Open `register.html` in your browser (or use the VS Code Live Server extension).

## Flow
1. **Register** – details are validated and saved in `localStorage`.
2. **Login** – username and password are checked against `localStorage`; on success the session is saved in `sessionStorage`.
3. **Home** – shows a personalised welcome message, username and email.
4. **Logout** – removes the session and returns to the login page.

The home page cannot be opened without an active login session.

## Concepts Covered

| Concept | Where |
| --- | --- |
| DOM selectors (`getElementById`, `querySelector`, `querySelectorAll`) | all JS files |
| `innerHTML` and `textContent` | messages, home page welcome |
| Changing CSS dynamically (`style`, `classList`) | input borders, button hover, dark mode |
| Creating / removing elements (`createElement`, `appendChild`, `remove`) | alert messages, home page details |
| Form validation | register.js, login.js |
| Attribute event (`onclick=""`) | Show/Hide password, Logout |
| Property event (`onkeyup`, `onchange`, `oninput`, `onclick`) | password strength, email check, remember me, dark mode |
| `addEventListener()` | submit, mouseover/mouseout, focus/blur, keyup, keydown, click |
| Click / Keyboard / Mouse / Form events | all pages |

### Local Storage
| Method | Used for |
| --- | --- |
| `setItem()` | save registered users, remembered username |
| `getItem()` | read users during login |
| `removeItem()` | remove remembered username (untick "Remember me") |
| `clear()` | "Clear All Data" button on home page |

### Session Storage
| Method | Used for |
| --- | --- |
| `setItem()` | save login session |
| `getItem()` | check login on home/login pages |
| `removeItem()` | logout |
| `clear()` | "Clear All Data" button on home page |

## Project Structure
```
User-Authentication/
├── register.html
├── login.html
├── home.html
├── css/
│   └── style.css
└── js/
    ├── register.js
    ├── login.js
    └── home.js
```

> **Security note:** This is a learning exercise only. Storing passwords in Local Storage is not secure. Real applications must use a backend with hashed passwords and server-side sessions or tokens.
