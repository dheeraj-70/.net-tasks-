// ================= SETTINGS =================
const API_URL = "https://dummyjson.com/users";
const USERS_PER_PAGE = 10;

let allUsers = [];   // every user (used for search, filters and stats)
let currentPage = 1;
let totalPages = 1;

// ================= DOM SELECTORS =================
const userContainer = document.getElementById("userContainer");
const message = document.getElementById("message");
const resultInfo = document.getElementById("resultInfo");

const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const deptFilter = document.getElementById("deptFilter");
const sortSelect = document.getElementById("sortSelect");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

const refreshBtn = document.getElementById("refreshBtn");
const resetBtn = document.getElementById("resetBtn");

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

// ================= MESSAGES =================
function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + type;
}

function hideMessage() {
    message.textContent = "";
    message.className = "message";
}

// ================= 1. LOAD ALL USERS (for stats, search and filters) =================
async function loadDashboard() {
    userContainer.innerHTML = "";
    showMessage("Loading users...", "loading");

    try {
        // limit=0 returns every user
        const response = await fetch(API_URL + "?limit=0");

        if (!response.ok) {
            throw new Error("Server responded with status " + response.status);
        }

        const data = await response.json();
        allUsers = data.users;

        showStats();
        fillDepartmentFilter();
        currentPage = 1;
        updateView();
    } catch (error) {
        showMessage("Unable to load users. The API may be unavailable. (" + error.message + ")", "error");
        resultInfo.textContent = "";
    }
}

// ================= 2. FETCH ONE PAGE FROM THE API (limit & skip) =================
async function fetchPage(page) {
    const skip = (page - 1) * USERS_PER_PAGE;
    let url = API_URL + "?limit=" + USERS_PER_PAGE + "&skip=" + skip;

    // Let the API do the sorting too, e.g. "firstName-asc"
    if (sortSelect.value !== "") {
        const parts = sortSelect.value.split("-");
        url = url + "&sortBy=" + parts[0] + "&order=" + parts[1];
    }

    userContainer.innerHTML = "";
    showMessage("Loading users...", "loading");

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Server responded with status " + response.status);
        }

        const data = await response.json();
        hideMessage();
        renderUsers(data.users);
        updatePagination(data.total, skip, data.users.length);
    } catch (error) {
        showMessage("Unable to load this page. Please try again. (" + error.message + ")", "error");
    }
}

// ================= 3. SEARCH, FILTER AND SORT =================

// True when the user has typed a search or picked a filter
function isFiltering() {
    return searchInput.value.trim() !== "" ||
        genderFilter.value !== "" ||
        ageFilter.value !== "" ||
        deptFilter.value !== "";
}

// Decide how to show the current page
function updateView() {
    if (isFiltering()) {
        showFilteredUsers();   // filter the users we already have
    } else {
        fetchPage(currentPage); // ask the API for the page
    }
}

function showFilteredUsers() {
    const searchText = searchInput.value.trim().toLowerCase();

    // Filter
    let result = allUsers.filter(function (user) {
        const matchesSearch =
            user.firstName.toLowerCase().includes(searchText) ||
            user.lastName.toLowerCase().includes(searchText);

        const matchesGender = genderFilter.value === "" || user.gender === genderFilter.value;

        let matchesAge = true;
        if (ageFilter.value === "above") matchesAge = user.age > 30;
        if (ageFilter.value === "below") matchesAge = user.age <= 30;

        const matchesDept = deptFilter.value === "" || user.company.department === deptFilter.value;

        return matchesSearch && matchesGender && matchesAge && matchesDept;
    });

    // Sort
    result = sortUsers(result);

    // Paginate
    const start = (currentPage - 1) * USERS_PER_PAGE;
    const pageUsers = result.slice(start, start + USERS_PER_PAGE);

    if (result.length === 0) {
        userContainer.innerHTML = "";
        showMessage("No users found. Try a different name or filter.", "empty");
    } else {
        hideMessage();
        renderUsers(pageUsers);
    }

    updatePagination(result.length, start, pageUsers.length);
}

function sortUsers(users) {
    const sorted = users.slice(); // copy so the original order is kept

    if (sortSelect.value === "firstName-asc") {
        sorted.sort(function (a, b) { return a.firstName.localeCompare(b.firstName); });
    } else if (sortSelect.value === "firstName-desc") {
        sorted.sort(function (a, b) { return b.firstName.localeCompare(a.firstName); });
    } else if (sortSelect.value === "age-asc") {
        sorted.sort(function (a, b) { return a.age - b.age; });
    } else if (sortSelect.value === "age-desc") {
        sorted.sort(function (a, b) { return b.age - a.age; });
    }

    return sorted;
}

// ================= 4. DISPLAY USER CARDS =================
function renderUsers(users) {
    userContainer.innerHTML = ""; // clear old cards

    users.forEach(function (user) {
        const card = document.createElement("div");
        card.className = "user-card";

        const address = user.address.address + ", " + user.address.city + ", " + user.address.state;

        card.innerHTML = `
            <div class="card-top">
                <img src="${user.image}" alt="${user.firstName}">
                <div>
                    <h3>${user.firstName} ${user.lastName}</h3>
                    <span class="badge">ID: ${user.id}</span>
                    <span class="badge ${user.gender}">${user.gender}</span>
                </div>
            </div>
            <ul class="card-info">
                <li><strong>First Name:</strong> ${user.firstName}</li>
                <li><strong>Last Name:</strong> ${user.lastName}</li>
                <li><strong>Age:</strong> ${user.age}</li>
                <li><strong>Email:</strong> ${user.email}</li>
                <li><strong>Phone:</strong> ${user.phone}</li>
                <li><strong>Address:</strong> ${address}</li>
                <li><strong>Company:</strong> ${user.company.name}</li>
                <li><strong>Department:</strong> ${user.company.department}</li>
            </ul>
        `;

        // View Details button
        const button = document.createElement("button");
        button.className = "btn btn-primary btn-full";
        button.textContent = "View Details";
        button.addEventListener("click", function () {
            openModal(user);
        });

        card.appendChild(button);
        userContainer.appendChild(card);
    });
}

// ================= 5. PAGINATION =================
function updatePagination(total, start, shownCount) {
    totalPages = Math.max(1, Math.ceil(total / USERS_PER_PAGE));

    pageInfo.textContent = "Page " + currentPage + " of " + totalPages;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage >= totalPages;

    if (total === 0) {
        resultInfo.textContent = "Showing 0 users";
    } else {
        resultInfo.textContent = "Showing " + (start + 1) + "–" + (start + shownCount) + " of " + total + " users";
    }
}

// ================= 6. STATS (total, gender, department) =================
function showStats() {
    let male = 0;
    let female = 0;
    const departments = {};

    allUsers.forEach(function (user) {
        if (user.gender === "male") male++;
        if (user.gender === "female") female++;

        const dept = user.company.department;
        departments[dept] = (departments[dept] || 0) + 1;
    });

    document.getElementById("totalCount").textContent = allUsers.length;
    document.getElementById("maleCount").textContent = male;
    document.getElementById("femaleCount").textContent = female;
    document.getElementById("deptCount").textContent = Object.keys(departments).length;

    // Department-wise chips
    const deptList = document.getElementById("deptList");
    deptList.innerHTML = "";

    Object.keys(departments).sort().forEach(function (name) {
        const chip = document.createElement("span");
        chip.className = "chip";
        chip.innerHTML = name + " <b>" + departments[name] + "</b>";
        deptList.appendChild(chip);
    });
}

// Fill the department dropdown from the data
function fillDepartmentFilter() {
    const selected = deptFilter.value;
    deptFilter.innerHTML = '<option value="">All Departments</option>';

    const names = [];
    allUsers.forEach(function (user) {
        if (!names.includes(user.company.department)) {
            names.push(user.company.department);
        }
    });

    names.sort().forEach(function (name) {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        deptFilter.appendChild(option);
    });

    deptFilter.value = selected; // keep the old choice after a refresh
}

// ================= 7. MODAL (View Details) =================
function openModal(user) {
    modalBody.innerHTML = `
        <div class="modal-header">
            <img src="${user.image}" alt="${user.firstName}">
            <div>
                <h2>${user.firstName} ${user.lastName}</h2>
                <p>@${user.username} &middot; ${user.role}</p>
            </div>
        </div>

        <h4>Personal</h4>
        <ul class="modal-info">
            <li><strong>User ID:</strong> ${user.id}</li>
            <li><strong>Age:</strong> ${user.age}</li>
            <li><strong>Gender:</strong> ${user.gender}</li>
            <li><strong>Birth Date:</strong> ${user.birthDate}</li>
            <li><strong>Blood Group:</strong> ${user.bloodGroup}</li>
            <li><strong>Height:</strong> ${user.height} cm</li>
            <li><strong>Weight:</strong> ${user.weight} kg</li>
            <li><strong>Eye Color:</strong> ${user.eyeColor}</li>
            <li><strong>University:</strong> ${user.university}</li>
        </ul>

        <h4>Contact</h4>
        <ul class="modal-info">
            <li><strong>Email:</strong> ${user.email}</li>
            <li><strong>Phone:</strong> ${user.phone}</li>
            <li><strong>Address:</strong> ${user.address.address}, ${user.address.city}, ${user.address.state} ${user.address.postalCode}, ${user.address.country}</li>
        </ul>

        <h4>Company</h4>
        <ul class="modal-info">
            <li><strong>Company:</strong> ${user.company.name}</li>
            <li><strong>Department:</strong> ${user.company.department}</li>
            <li><strong>Job Title:</strong> ${user.company.title}</li>
        </ul>
    `;

    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
}

// ================= EVENT LISTENERS =================

// Search while typing
searchInput.addEventListener("input", function () {
    currentPage = 1;
    updateView();
});

// Filters and sorting
[genderFilter, ageFilter, deptFilter, sortSelect].forEach(function (select) {
    select.addEventListener("change", function () {
        currentPage = 1;
        updateView();
    });
});

// Pagination buttons
prevBtn.addEventListener("click", function () {
    if (currentPage > 1) {
        currentPage--;
        updateView();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
});

nextBtn.addEventListener("click", function () {
    if (currentPage < totalPages) {
        currentPage++;
        updateView();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
});

// Reset all filters
resetBtn.addEventListener("click", function () {
    searchInput.value = "";
    genderFilter.value = "";
    ageFilter.value = "";
    deptFilter.value = "";
    sortSelect.value = "";
    currentPage = 1;
    updateView();
});

// Refresh data from the API
refreshBtn.addEventListener("click", function () {
    loadDashboard();
});

// Close modal: X button, click outside, or Escape key
modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeModal();
    }
});

// ================= START =================
loadDashboard();
