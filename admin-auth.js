// =======================================
// ANTONY NGANDA - ADMIN AUTHENTICATION
// =======================================

import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

// ADMIN ACCOUNT
const ADMIN_EMAIL = "antonynganda563@gmail.com";

// AUTHENTICATION CHECK
onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.replace("login.html");
        return;
    }

    // Only allow the administrator
    if (
        user.email !== ADMIN_EMAIL ||
        !user.emailVerified
    ) {
        await signOut(auth);
        window.location.replace("login.html");
        return;
    }

    // Display administrator email
    const emailDisplay =
        document.getElementById("adminEmailDisplay");

    if (emailDisplay) {
        emailDisplay.textContent = user.email;
    }

    // Show dashboard
    document.body.classList.add("auth-ready");
    document.body.classList.remove("auth-checking");

    // Load dashboard JavaScript as a module
    const script = document.createElement("script");

    script.type = "module";
    script.src = "./admin.js";

    script.onerror = () => {
        console.error("Could not load admin.js");
        alert("Dashboard could not load. Please refresh.");
    };

    document.body.appendChild(script);

});

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", async () => {

        logoutBtn.disabled = true;
        logoutBtn.textContent = "Logging out...";

        try {

            await signOut(auth);
            window.location.replace("login.html");

        } catch (error) {

            console.error("Logout error:", error);

            logoutBtn.disabled = false;
            logoutBtn.textContent = "Logout";

            alert("Logout failed. Please try again.");

        }

    });

}
