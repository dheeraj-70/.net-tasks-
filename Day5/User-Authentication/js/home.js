// ================= PROTECT THE HOME PAGE =================
// If there is no login session, go back to the login page
const sessionData = sessionStorage.getItem("loggedInUser");

if (sessionData === null) {
    window.location.replace("login.html");
}

// Also check when the page is shown from the browser's Back button
window.addEventListener("pageshow", function () {
    if (sessionStorage.getItem("loggedInUser") === null) {
        window.location.replace("login.html");
    }
});

// ================= DOM SELECTORS =================
const welcome = document.getElementById("welcome");
const loginTime = document.getElementById("loginTime");
const detailsList = document.getElementById("details");
const themeBtn = document.getElementById("themeBtn");
const clearBtn = document.getElementById("clearBtn");
const homeCard = document.querySelector("#homeCard");

// ================= DISPLAY USER DETAILS =================
const user = JSON.parse(sessionData);

if (user) {
    // innerHTML for the HTML structure, textContent for the user's own data
    welcome.innerHTML = "Welcome, <span id='userName'></span>!";
    document.getElementById("userName").textContent = user.fullName;

    loginTime.textContent = "Logged in at: " + user.loginTime;

    // Create one list item for each detail
    const details = [
        { label: "Full Name", value: user.fullName },
        { label: "Username", value: user.username },
        { label: "Email", value: user.email }
    ];

    details.forEach(function (item) {
        const li = document.createElement("li");

        const label = document.createElement("strong");
        label.textContent = item.label;

        const value = document.createElement("span");
        value.textContent = item.value;

        li.appendChild(label);
        li.appendChild(value);
        detailsList.appendChild(li);
    });

    // Show the page only after we know the user is logged in
    document.body.style.visibility = "visible";
}

// ================= 1. ATTRIBUTE WAY =================
// Called from onclick="logout()" in home.html
function logout() {
    sessionStorage.removeItem("loggedInUser"); // clear login session
    window.location.replace("login.html");
}

// ================= 2. PROPERTY WAY =================
// Click event: toggle dark mode (changing CSS dynamically)
themeBtn.onclick = function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }
};

// ================= 3. EVENT LISTENER WAY =================

// Mouse events on the card
homeCard.addEventListener("mouseenter", function () {
    homeCard.style.boxShadow = "0 15px 40px rgba(0, 0, 0, 0.25)";
});
homeCard.addEventListener("mouseleave", function () {
    homeCard.style.boxShadow = "";
});

// Keyboard event: press "L" to log out quickly
document.addEventListener("keydown", function (event) {
    if (event.key === "l" || event.key === "L") {
        logout();
    }
});

// Click event: remove ALL saved data
clearBtn.addEventListener("click", function () {
    const sure = confirm("This will delete all registered users and log you out. Continue?");
    if (sure) {
        localStorage.clear();   // remove all registration data
        sessionStorage.clear(); // remove all session data
        window.location.replace("register.html");
    }
});
