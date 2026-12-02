// =====================================
// ANTONY NGANDA - FIREBASE LOGIN SYSTEM
// =====================================

import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    onAuthStateChanged
} from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

// 1. FIREBASE CONFIGURATION

const firebaseConfig = {
    apiKey: "AIzaSyAkyEFykoSo6BGJrg6bNrNYkSFEuFLlTF8",
    authDomain: "antony-portfolio-admin.firebaseapp.com",
    projectId: "antony-portfolio-admin",
    storageBucket: "antony-portfolio-admin.firebasestorage.app",
    messagingSenderId: "996122183482",
    appId: "1:996122183482:web:b9ad3ff2a80bb4682fb203"
};

// 2. INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 3. GET HTML ELEMENTS

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");
const togglePassword = document.getElementById("togglePassword");
const loginButton = document.querySelector(".login-btn");

// 4. SHOW / HIDE PASSWORD

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});

// 5. CHECK EXISTING LOGIN SESSION

onAuthStateChanged(auth, (user) => {

    if (user) {
        window.location.replace("admin.html");
    }

});

// 6. LOGIN FUNCTION

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    message.textContent = "";
    loginButton.disabled = true;
    loginButton.textContent = "Signing in...";

    try {

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        message.style.color = "green";
        message.textContent = "Login successful!";

        window.location.replace("admin.html");

    } catch (error) {

        console.error("Login error:", error.code);

        message.style.color = "#dc2626";

        if (
            error.code === "auth/invalid-credential" ||
            error.code === "auth/wrong-password" ||
            error.code === "auth/user-not-found"
        ) {
            message.textContent =
                "Wrong email or password. Please try again.";

        } else if (error.code === "auth/too-many-requests") {

            message.textContent =
                "Too many attempts. Please try again later.";

        } else if (
            error.code === "auth/network-request-failed"
        ) {

            message.textContent =
                "Network error. Check your internet connection.";

        } else {

            message.textContent =
                "Login failed. Please check your account settings.";

        }

    } finally {

        loginButton.disabled = false;
        loginButton.textContent = "Sign In";

    }

});
