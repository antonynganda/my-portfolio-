
import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { getFirestore } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// Use the exact configuration already in admin-auth.js
const firebaseConfig = {
    apiKey: "PASTE_YOUR_EXISTING_API_KEY",
    authDomain: "antony-portfolio-admin.firebaseapp.com",
    projectId: "antony-portfolio-admin",
    storageBucket: "antony-portfolio-admin.firebasestorage.app",
    messagingSenderId: "996122183482",
    appId: "1:996122183482:web:b9ad3ff2a80bb4682fb203"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

