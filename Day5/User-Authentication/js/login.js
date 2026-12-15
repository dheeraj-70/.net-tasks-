// ================= DOM SELECTORS =================
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.querySelector("#password");
const rememberCheckbox = document.getElementById("rememberMe");
const capsWarning = document.getElementById("capsWarning");
const loginBtn = document.getElementById("loginBtn");

// If the user is already logged in, send them to the home page
if (sessionStorage.getItem("loggedInUser")) {
    window.location.href = "home.html";
}

// Fill the saved username (if "Remember me" was used before)
const savedUsername = localStorage.getItem("rememberedUsername");
if (savedUsername) {
    usernameInput.value = savedUsername;
    rememberCheckbox.checked = true;
}

// ================= HELPER FUNCTION =================

// Create a message element and remove it after 3 seconds
function showMessage(text, type) {
    const box = document.getElementById("message");
    box.innerHTML = "";

    const msg = document.createElement("div");
    msg.className = "alert " + type;
    msg.textContent = text;
    box.appendChild(msg);

    setTimeout(function () {
        msg.remove();
    }, 3000);
}

// ================= 1. ATTRIBUTE WAY =================
// Called from onclick="togglePassword(...)" in login.html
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

// Change event: if "Remember me" is unticked, remove the saved username
rememberCheckbox.onchange = function () {
    if (!rememberCheckbox.checked) {
        localStorage.removeItem("rememberedUsername");
        showMessage("Saved username removed.", "info");
    }
};

// Input event: reset the red border when the user starts typing again
usernameInput.oninput = function () {
    usernameInput.style.borderColor = "#dcdfe6";
};

// ================= 3. EVENT LISTENER WAY =================

// Keyboard event: warn when Caps Lock is on
passwordInput.addEventListener("keyup", function (event) {
    if (event.getModifierState && event.getModifierState("CapsLock")) {
        capsWarning.textContent = "Caps Lock is ON";
    } else {
        capsWarning.textContent = "";
    }
    passwordInput.style.borderColor = "#dcdfe6";
});

// Mouse events on the Login button
loginBtn.addEventListener("mouseover", function () {
    loginBtn.style.transform = "scale(1.03)";
});
loginBtn.addEventListener("mouseout", function () {
    loginBtn.style.transform = "scale(1)";
});

// Form submit event: check the username and password
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    // Empty field check
    if (username === "" || password === "") {
        showMessage("Please enter both username and password.", "error");
        if (username === "") usernameInput.style.borderColor = "#e74c3c";
        if (password === "") passwordInput.style.borderColor = "#e74c3c";
        return;
    }

    // Get registered users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.length === 0) {
        showMessage("No registered users found. Please register first.", "error");
        return;
    }

    // Find a matching user
    let foundUser = null;
    for (let i = 0; i < users.length; i++) {
        if (users[i].username === username && users[i].password === password) {
            foundUser = users[i];
            break;
        }
    }

    if (foundUser === null) {
        showMessage("Invalid username or password.", "error");
        usernameInput.style.borderColor = "#e74c3c";
        passwordInput.style.borderColor = "#e74c3c";
        passwordInput.value = "";
        return;
    }

    // Remember username if the checkbox is ticked
    if (rememberCheckbox.checked) {
        localStorage.setItem("rememberedUsername", foundUser.username);
    }

    // Save the login session (password is NOT stored in the session)
    const sessionUser = {
        fullName: foundUser.fullName,
        username: foundUser.username,
        email: foundUser.email,
        loginTime: new Date().toLocaleString()
    };
    sessionStorage.setItem("loggedInUser", JSON.stringify(sessionUser));

    showMessage("Login successful! Redirecting...", "success");
    loginBtn.disabled = true;

    setTimeout(function () {
        window.location.href = "home.html";
    }, 1000);
});
