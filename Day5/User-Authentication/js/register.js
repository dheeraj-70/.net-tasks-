// ================= DOM SELECTORS =================
const registerForm = document.getElementById("registerForm");
const fullNameInput = document.getElementById("fullName");
const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const strengthText = document.getElementById("strength");
const registerBtn = document.getElementById("registerBtn");
const allInputs = document.querySelectorAll("input");

// If the user is already logged in, send them to the home page
if (sessionStorage.getItem("loggedInUser")) {
    window.location.href = "home.html";
}

// ================= HELPER FUNCTIONS =================

// Create a message element and remove it after 3 seconds
function showMessage(text, type) {
    const box = document.getElementById("message");
    box.innerHTML = ""; // remove any old message

    const msg = document.createElement("div"); // create element
    msg.className = "alert " + type;
    msg.textContent = text;
    box.appendChild(msg);

    setTimeout(function () {
        msg.remove(); // remove element
    }, 3000);
}

// Show or clear an error below an input and change its border colour
function setError(input, errorId, text) {
    document.getElementById(errorId).textContent = text;
    if (text === "") {
        input.style.borderColor = "#2ecc71"; // green = ok
    } else {
        input.style.borderColor = "#e74c3c"; // red = error
    }
}

// Get the list of registered users from localStorage
function getUsers() {
    const data = localStorage.getItem("users");
    if (data === null) {
        return [];
    }
    return JSON.parse(data);
}

// ================= 1. ATTRIBUTE WAY =================
// Called from onclick="togglePassword(...)" in register.html
function togglePassword(inputId, button) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        button.textContent = "Hide";
    } else {
        input.type = "password";
        button.textContent = "Show";
    }
}

// ================= 2. PROPERTY WAY =================

// Keyboard event: show password strength while typing
passwordInput.onkeyup = function () {
    const length = passwordInput.value.length;

    if (length === 0) {
        strengthText.textContent = "";
    } else if (length < 6) {
        strengthText.textContent = "Weak password";
        strengthText.style.color = "#e74c3c";
    } else if (length < 10) {
        strengthText.textContent = "Medium password";
        strengthText.style.color = "#f39c12";
    } else {
        strengthText.textContent = "Strong password";
        strengthText.style.color = "#2ecc71";
    }
};

// Change event: check email format when the user leaves the field
emailInput.onchange = function () {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
        setError(emailInput, "emailError", "Please enter a valid email address");
    } else {
        setError(emailInput, "emailError", "");
    }
};

// ================= 3. EVENT LISTENER WAY =================

// Mouse events on the Register button
registerBtn.addEventListener("mouseover", function () {
    registerBtn.style.transform = "scale(1.03)";
});
registerBtn.addEventListener("mouseout", function () {
    registerBtn.style.transform = "scale(1)";
});

// Focus / blur events: highlight the active input
allInputs.forEach(function (input) {
    input.addEventListener("focus", function () {
        input.style.backgroundColor = "#f0f4ff";
    });
    input.addEventListener("blur", function () {
        input.style.backgroundColor = "#ffffff";
    });
});

// Form submit event: validate and save the user
registerForm.addEventListener("submit", function (event) {
    event.preventDefault(); // stop page reload

    // Read input values
    const fullName = fullNameInput.value.trim();
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;

    let isValid = true;

    // Full Name
    if (fullName === "") {
        setError(fullNameInput, "fullNameError", "Full name is required");
        isValid = false;
    } else if (fullName.length < 3) {
        setError(fullNameInput, "fullNameError", "Full name must be at least 3 characters");
        isValid = false;
    } else {
        setError(fullNameInput, "fullNameError", "");
    }

    // Username
    if (username === "") {
        setError(usernameInput, "usernameError", "Username is required");
        isValid = false;
    } else if (username.length < 4) {
        setError(usernameInput, "usernameError", "Username must be at least 4 characters");
        isValid = false;
    } else if (username.includes(" ")) {
        setError(usernameInput, "usernameError", "Username cannot contain spaces");
        isValid = false;
    } else {
        setError(usernameInput, "usernameError", "");
    }

    // Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        setError(emailInput, "emailError", "Email is required");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        setError(emailInput, "emailError", "Please enter a valid email address");
        isValid = false;
    } else {
        setError(emailInput, "emailError", "");
    }

    // Password
    if (password === "") {
        setError(passwordInput, "passwordError", "Password is required");
        isValid = false;
    } else if (password.length < 6) {
        setError(passwordInput, "passwordError", "Password must be at least 6 characters");
        isValid = false;
    } else {
        setError(passwordInput, "passwordError", "");
    }

    // Confirm Password
    if (confirmPassword === "") {
        setError(confirmInput, "confirmPasswordError", "Please confirm your password");
        isValid = false;
    } else if (password !== confirmPassword) {
        setError(confirmInput, "confirmPasswordError", "Passwords do not match");
        isValid = false;
    } else {
        setError(confirmInput, "confirmPasswordError", "");
    }

    if (!isValid) {
        showMessage("Please fix the errors above.", "error");
        return;
    }

    // Check if username or email already exists
    const users = getUsers();
    for (let i = 0; i < users.length; i++) {
        if (users[i].username.toLowerCase() === username.toLowerCase()) {
            setError(usernameInput, "usernameError", "Username already taken");
            showMessage("This username is already registered.", "error");
            return;
        }
        if (users[i].email.toLowerCase() === email.toLowerCase()) {
            setError(emailInput, "emailError", "Email already registered");
            showMessage("This email is already registered.", "error");
            return;
        }
    }

    // Save the new user in localStorage
    // NOTE: storing passwords in localStorage is only for learning purposes
    users.push({
        fullName: fullName,
        username: username,
        email: email,
        password: password
    });
    localStorage.setItem("users", JSON.stringify(users));

    showMessage("Registration successful! Redirecting to login...", "success");
    registerForm.reset();
    strengthText.textContent = "";
    registerBtn.disabled = true;

    // Go to login page after 1.5 seconds
    setTimeout(function () {
        window.location.href = "login.html";
    }, 1500);
});
