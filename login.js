
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// SHOW / HIDE PASSWORD

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});

// LOGIN FORM

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    message.textContent =
        "Authentication is not connected yet.";

});

