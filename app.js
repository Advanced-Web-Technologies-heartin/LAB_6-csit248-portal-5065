
// Enrollment: A85204925065 | Started: 2026-12-07

const registrationForm = document.getElementById("registration-form");
const errorsList = document.getElementById("form-errors");

const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const city = document.getElementById("city");

if (registrationForm !== null) {

    function validate() {
        const errors = [];

        if (fullName.value.trim() === "") {
            errors.push("Full name is required.");
        }

        if (email.value.trim() === "") {
            errors.push("Email is required.");
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            errors.push("Enter a valid email address.");
        }

        if (phone.value.trim() === "") {
            errors.push("Phone is required.");
        } else if (!/^\d{9}$/.test(phone.value)) {
            errors.push("Phone must contain exactly 9 digits.");
        }

        if (password.value === "") {
            errors.push("Password is required.");
        } else if (password.value.length < 7) {
            errors.push("Password must contain at least 7 characters.");
        }

        if (confirmPassword.value === "") {
            errors.push("Confirm password is required.");
        } else if (password.value !== confirmPassword.value) {
            errors.push("Passwords do not match.");
        }

        if (city.value === "") {
            errors.push("Please select your city.");
        }

        return errors;
    }

    function showErrors(errors) {
        errorsList.textContent = "";

        errors.forEach(function(error) {
            const li = document.createElement("li");
            li.textContent = error;
            errorsList.appendChild(li);
        });
    }

    registrationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const errors = validate();
        showErrors(errors);

        if (errors.length === 0) {
            const name = fullName.value.trim();
            const confirmed = confirm("Register " + name + "?");

            if (confirmed) {
                location.href = "board.html?name=" + encodeURIComponent(name);
            }
        }
    });

    const nameCounter = document.getElementById("name-counter");
    const cityMessage = document.getElementById("city-message");

    fullName.maxLength = 25;

    function isFieldValid(field) {
        if (field === fullName) {
            return field.value.trim() !== "";
        }

        if (field === email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
        }

        if (field === phone) {
            return /^\d{9}$/.test(field.value);
        }

        if (field === password) {
            return field.value.length >= 7;
        }

        if (field === confirmPassword) {
            return field.value !== "" && field.value === password.value;
        }

        if (field === city) {
            return field.value !== "";
        }

        return true;
    }

    const fields = [
        fullName,
        email,
        phone,
        password,
        confirmPassword,
        city
    ];

    fields.forEach(function(field) {
        field.addEventListener("blur", function() {
            field.classList.toggle("invalid", !isFieldValid(field));
        });
    });

    fullName.addEventListener("keyup", function() {
        const remaining = 25 - fullName.value.length;
        nameCounter.textContent = remaining + " characters left";
    });

    city.addEventListener("change", function() {
        cityMessage.textContent = "You chose " + city.value;
    });
}

const studentsTable = document.getElementById("students-table");
const boardMessage = document.getElementById("board-message");

let studentsData = [];

async function loadStudents() {
    try {
        const response = await fetch("students.json");

        if (!response.ok) {
            throw new Error("Could not load students.json");
        }

        const students = await response.json();
        studentsData = students;
        displayStudents(studentsData);

    } catch (error) {
        if (boardMessage !== null) {
            boardMessage.textContent = "Error loading student data.";
        }
    }
}

function grade(marks) {
    if (marks < 45) {
        return "Fail";
    } else if (marks >= 75) {
        return "Distinction";
    } else {
        return "Pass";
    }
}

function displayStudents(students) {
    if (studentsTable === null) {
        return;
    }

    studentsTable.textContent = "";

    students.forEach(function(student) {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const marksCell = document.createElement("td");
        marksCell.textContent = student.marks;

        const cityCell = document.createElement("td");
        cityCell.textContent = student.city;

        const gradeCell = document.createElement("td");
        gradeCell.textContent = grade(student.marks);

        row.appendChild(nameCell);
        row.appendChild(marksCell);
        row.appendChild(cityCell);
        row.appendChild(gradeCell);

        studentsTable.appendChild(row);
    });
}

const sortOptions = document.getElementById("sort-options");

if (sortOptions !== null) {
    sortOptions.addEventListener("change", function() {
        const sortedStudents = [...studentsData];

        if (sortOptions.value === "name") {
            sortedStudents.sort(function(a, b) {
                return a.name.localeCompare(b.name);
            });
        } else if (sortOptions.value === "marks") {
            sortedStudents.sort(function(a, b) {
                return b.marks - a.marks;
            });
        }

        displayStudents(sortedStudents);
    });
}

if (studentsTable !== null) {
    loadStudents();
}

const welcomeMessage = document.getElementById("welcome-message");
const loadTime = document.getElementById("load-time");

if (welcomeMessage !== null) {
    const name = new URLSearchParams(location.search).get("name");
    welcomeMessage.textContent = "Welcome, " + (name || "student");
}

if (loadTime !== null) {
    loadTime.textContent = "Load time: " + new Date().toLocaleString();
}

const backButton = document.getElementById("back-button");

if (backButton !== null) {
    backButton.addEventListener("click", function() {
        history.back();
    });
}

console.log("A85204925065");
