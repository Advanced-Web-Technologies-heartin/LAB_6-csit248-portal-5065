// Enrollment: A85204925065 | Started: 2026-12-07

const registrationForm = document.getElementById("registration-form");
const errorsList = document.getElementById("form-errors");

const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const city = document.getElementById("city");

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

console.log("A85204925065");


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