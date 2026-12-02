
// =======================================
// ANTONY NGANDA - ADMIN AUTHENTICATION
// =======================================

import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getAuth,
    onAuthStateChanged,
    signOut
} from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

// FIREBASE CONFIGURATION

const firebaseConfig = {
    apiKey: "AIzaSyAkyEFykoSo6BGJrg6bNrNYkSFEuFLlTF8",
    authDomain: "antony-portfolio-admin.firebaseapp.com",
    projectId: "antony-portfolio-admin",
    storageBucket: "antony-portfolio-admin.firebasestorage.app",
    messagingSenderId: "996122183482",
    appId: "1:996122183482:web:b9ad3ff2a80bb4682fb203"
};

// INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ADMIN ACCOUNT

const ADMIN_EMAIL = "antonynganda563@gmail.com";

// AUTHENTICATION CHECK

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.replace("login.html");
        return;
    }

    // Only allow the designated administrator

    if (user.email !== ADMIN_EMAIL) {

        await signOut(auth);
        window.location.replace("login.html");
        return;
    }

    // Display administrator email

    document.getElementById("adminEmailDisplay").textContent =
        user.email;

    // Show dashboard

    document.body.classList.add("auth-ready");
    document.body.classList.remove("auth-checking");

    // Load existing dashboard JavaScript after authentication

    const script = document.createElement("script");
    script.src = "admin.js";
    script.onload = () => {
        console.log("Admin dashboard loaded successfully.");
    };

    script.onerror = () => {
        console.error("Could not load admin.js");
    };

    document.body.appendChild(script);

});

// LOGOUT

document.getElementById("logoutBtn").addEventListener(
    "click",
    async () => {

        const button = document.getElementById("logoutBtn");

        button.disabled = true;
        button.textContent = "Logging out...";

        try {

            await signOut(auth);
            window.location.replace("login.html");

        } catch (error) {

            console.error("Logout error:", error);

            button.disabled = false;
            button.textContent = "Logout";

            alert("Logout failed. Please try again.");

        }

    }
);

