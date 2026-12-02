import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// YOUR FIREBASE PROJECT CONFIGURATION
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

// FIREBASE AUTHENTICATION
export const auth = getAuth(app);

// FIRESTORE DATABASE
export const db = getFirestore(app);
