// =============================================
// ANTONY NGANDA - FIRESTORE ADMIN DASHBOARD
// =============================================

import { db } from "./firebase-config.js";

import {
    doc,
    setDoc,
    collection,
    addDoc,
    deleteDoc,
    onSnapshot,
    getDocs
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// =============================================
// COMMON ELEMENTS
// =============================================

const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const backdrop = document.getElementById("sidebarBackdrop");

const projectCount = document.getElementById("projectCount");
const skillCount = document.getElementById("skillCount");

// =============================================
// MOBILE SIDEBAR
// =============================================

function closeSidebar() {
    sidebar?.classList.remove("open", "active");
    backdrop?.classList.remove("active");
}

if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", (event) => {
        event.stopPropagation();

        sidebar.classList.toggle("open");
        sidebar.classList.toggle("active");

        backdrop?.classList.toggle("active");
    });

    backdrop?.addEventListener("click", closeSidebar);

    document.querySelectorAll(".sidebar nav a").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".sidebar nav a").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
            closeSidebar();
        });
    });

    document.addEventListener("click", event => {
        if (
            window.innerWidth <= 768 &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            closeSidebar();
        }
    });
}

// =============================================
// FIRESTORE COLLECTIONS
// =============================================

const profileRef = doc(db, "portfolio", "profile");
const contactRef = doc(db, "portfolio", "contact");

const projectsRef = collection(db, "portfolio", "projects", "items");
const skillsRef = collection(db, "portfolio", "skills", "items");

// =============================================
// MESSAGE HELPER
// =============================================

function showMessage(element, message, isError = false) {
    if (!element) return;

    element.textContent = message;
    element.style.color = isError ? "#dc2626" : "#16a34a";

    setTimeout(() => {
        element.textContent = "";
    }, 4000);
}

// =============================================
// PROFILE MANAGEMENT
// =============================================

// =============================================
// PROFILE MANAGEMENT - FIXED
// =============================================

const profileForm = document.getElementById("profileForm");

const adminName = document.getElementById("adminName");
const adminTitle = document.getElementById("adminTitle");
const adminEmail = document.getElementById("adminEmail");
const adminBio = document.getElementById("adminBio");

const profileMessage = document.getElementById("profileMessage");

const defaultProfile = {
    name: "Antony Nganda",
    title: "Software Engineer | Web Designer | IT Support",
    email: "antonynganda563@gmail.com",
    bio: "BSc Computer Science graduate from Chuka University."
};

// Load saved profile
onSnapshot(profileRef, snapshot => {

    const profile = snapshot.exists()
        ? snapshot.data()
        : defaultProfile;

    if (adminName) adminName.value = profile.name || "";
    if (adminTitle) adminTitle.value = profile.title || "";
    if (adminEmail) adminEmail.value = profile.email || "";
    if (adminBio) adminBio.value = profile.bio || "";

}, error => {
    console.error("Profile loading error:", error);
    showMessage(profileMessage, "Unable to load profile.", true);
});

// Save updated profile
profileForm?.addEventListener("submit", async event => {

    event.preventDefault();

    const profile = {
        name: adminName.value.trim(),
        title: adminTitle.value.trim(),
        email: adminEmail.value.trim(),
        bio: adminBio.value.trim(),
        updatedAt: new Date().toISOString()
    };

    try {

        await setDoc(profileRef, profile);

        showMessage(
            profileMessage,
            "Profile updated successfully!"
        );

    } catch (error) {

        console.error("Profile save error:", error);

        showMessage(
            profileMessage,
            "Profile update failed: " + error.message,
            true
        );
    }
});

// =============================================
// PROJECT MANAGEMENT
// =============================================

const projectForm = document.getElementById("projectForm");

const projectName = document.getElementById("projectName");
const projectDescription = document.getElementById("projectDescription");
const projectTech = document.getElementById("projectTech");
const projectGithub = document.getElementById("projectGithub");
const projectDemo = document.getElementById("projectDemo");

const projectsList = document.getElementById("projectsList");
const projectMessage = document.getElementById("projectMessage");

let currentProjects = [];

onSnapshot(projectsRef, snapshot => {

    currentProjects = snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
    }));

    displayProjects();

}, error => {
    console.error("Projects loading error:", error);
    showMessage(projectMessage, "Unable to load projects.", true);
});

function displayProjects() {

    if (!projectsList) return;

    projectsList.replaceChildren();

    if (projectCount) {
        projectCount.textContent = currentProjects.length;
    }

    if (currentProjects.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "No projects added yet.";
        empty.className = "empty-projects";
        projectsList.appendChild(empty);
        return;
    }

    currentProjects.forEach(project => {

        const card = document.createElement("div");
        card.className = "project-item";

        const title = document.createElement("h3");
        title.textContent = project.name || "";
        card.appendChild(title);

        const description = document.createElement("p");
        description.textContent = project.description || "";
        card.appendChild(description);

        const techContainer = document.createElement("div");
        techContainer.className = "project-tech";

        (project.technologies || "").split(",").forEach(tech => {
            if (!tech.trim()) return;

            const tag = document.createElement("span");
            tag.className = "tech-tag";
            tag.textContent = tech.trim();

            techContainer.appendChild(tag);
        });

        card.appendChild(techContainer);

        const links = document.createElement("div");
        links.className = "project-links";

        if (project.github) {
            const link = document.createElement("a");
            link.href = project.github;
            link.textContent = "GitHub";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            links.appendChild(link);
        }

        if (project.demo) {
            const link = document.createElement("a");
            link.href = project.demo;
            link.textContent = "Live Demo";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            links.appendChild(link);
        }

        card.appendChild(links);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-project";
        deleteButton.textContent = "Delete Project";

        deleteButton.addEventListener("click", async () => {

            if (!confirm("Are you sure you want to delete this project?")) {
                return;
            }

            try {
                await deleteDoc(doc(projectsRef, project.id));
                showMessage(projectMessage, "Project deleted successfully!");
            } catch (error) {
                console.error(error);
                showMessage(projectMessage, "Could not delete project.", true);
            }
        });

        card.appendChild(deleteButton);
        projectsList.appendChild(card);
    });
}

// Add project

projectForm?.addEventListener("submit", async event => {

    event.preventDefault();

    const project = {
        name: projectName.value.trim(),
        description: projectDescription.value.trim(),
        technologies: projectTech.value.trim(),
        github: projectGithub.value.trim(),
        demo: projectDemo.value.trim(),
        createdAt: new Date().toISOString()
    };

    if (!project.name || !project.description) {
        showMessage(projectMessage, "Enter a project name and description.", true);
        return;
    }

    try {
        await addDoc(projectsRef, project);

        projectForm.reset();

        showMessage(projectMessage, "Project saved to Firestore!");

    } catch (error) {
        console.error(error);
        showMessage(projectMessage, "Could not save project.", true);
    }
});

// =============================================
// SKILLS MANAGEMENT
// =============================================

const skillForm = document.getElementById("skillForm");

const skillNameInput = document.getElementById("skillName");
const skillCategoryInput = document.getElementById("skillCategory");

const skillsList = document.getElementById("skillsList");
const skillMessage = document.getElementById("skillMessage");

let currentSkills = [];

onSnapshot(skillsRef, snapshot => {

    currentSkills = snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
    }));

    displaySkills();

}, error => {
    console.error("Skills loading error:", error);
    showMessage(skillMessage, "Unable to load skills.", true);
});

function displaySkills() {

    if (!skillsList) return;

    skillsList.replaceChildren();

    if (skillCount) {
        skillCount.textContent = currentSkills.length;
    }

    if (currentSkills.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-projects";
        empty.textContent = "No skills added yet.";
        skillsList.appendChild(empty);
        return;
    }

    currentSkills.forEach(skill => {

        const card = document.createElement("div");
        card.className = "skill-item";

        const info = document.createElement("div");
        info.className = "skill-info";

        const name = document.createElement("h3");
        name.textContent = skill.name || "";

        const category = document.createElement("span");
        category.className = "skill-category";
        category.textContent = skill.category || "";

        info.appendChild(name);
        info.appendChild(category);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-skill";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", async () => {

            if (!confirm("Delete this skill?")) return;

            try {
                await deleteDoc(doc(skillsRef, skill.id));
                showMessage(skillMessage, "Skill deleted successfully!");
            } catch (error) {
                console.error(error);
                showMessage(skillMessage, "Could not delete skill.", true);
            }
        });

        card.appendChild(info);
        card.appendChild(deleteButton);

        skillsList.appendChild(card);
    });
}

// Add skill

skillForm?.addEventListener("submit", async event => {

    event.preventDefault();

    const name = skillNameInput.value.trim();
    const category = skillCategoryInput.value;

    if (!name || !category) return;

    const exists = currentSkills.some(skill =>
        (skill.name || "").toLowerCase() === name.toLowerCase()
    );

    if (exists) {
        showMessage(skillMessage, "This skill already exists.", true);
        return;
    }

    try {

        await addDoc(skillsRef, {
            name,
            category,
            createdAt: new Date().toISOString()
        });

        skillForm.reset();

        showMessage(skillMessage, "Skill saved to Firestore!");

    } catch (error) {
        console.error(error);
        showMessage(skillMessage, "Could not save skill.", true);
    }
});

// =============================================
// CONTACT MANAGEMENT
// =============================================

const contactForm = document.getElementById("contactForm");

const contactEmail = document.getElementById("contactEmail");
const contactPhone = document.getElementById("contactPhone");
const contactGithub = document.getElementById("contactGithub");
const contactLinkedin = document.getElementById("contactLinkedin");

const contactMessage = document.getElementById("contactMessage");
const contactPreview = document.getElementById("contactPreview");

const defaultContact = {
    email: "antonynganda563@gmail.com",
    phone: "",
    github: "https://github.com/antonynganda",
    linkedin: "https://www.linkedin.com/in/antony-nganda-94b819296"
};

function displayContactInfo(contact) {

    if (!contactPreview) return;

    contactPreview.replaceChildren();

    const entries = [
        { label: "Email", value: contact.email, icon: "fa-envelope" },
        { label: "Phone", value: contact.phone, icon: "fa-phone" },
        { label: "GitHub", value: contact.github, icon: "fa-brands fa-github" },
        { label: "LinkedIn", value: contact.linkedin, icon: "fa-brands fa-linkedin" }
    ];

    entries.forEach(item => {

        if (!item.value) return;

        const card = document.createElement("div");
        card.className = "contact-preview-item";

        const icon = document.createElement("i");
        icon.className = item.icon;

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = item.label;

        const value = document.createElement("p");
        value.textContent = item.value;

        details.appendChild(heading);
        details.appendChild(value);

        card.appendChild(icon);
        card.appendChild(details);

        contactPreview.appendChild(card);
    });
}

// Load contact information

onSnapshot(contactRef, snapshot => {

    const contact = snapshot.exists()
        ? snapshot.data()
        : defaultContact;

    if (contactEmail) contactEmail.value = contact.email || "";
    if (contactPhone) contactPhone.value = contact.phone || "";
    if (contactGithub) contactGithub.value = contact.github || "";
    if (contactLinkedin) contactLinkedin.value = contact.linkedin || "";

    displayContactInfo(contact);

}, error => {
    console.error("Contact loading error:", error);
    showMessage(contactMessage, "Unable to load contact information.", true);
});

// Save contact information

contactForm?.addEventListener("submit", async event => {

    event.preventDefault();

    const contact = {
        email: contactEmail.value.trim(),
        phone: contactPhone.value.trim(),
        github: contactGithub.value.trim(),
        linkedin: contactLinkedin.value.trim(),
        updatedAt: new Date().toISOString()
    };

    try {

        await setDoc(contactRef, contact);

        showMessage(contactMessage, "Contact information saved to Firestore!");

    } catch (error) {
        console.error(error);
        showMessage(contactMessage, "Could not save contact information.", true);
    }
});

// =============================================
// PROFILE IMAGE PREVIEW
// =============================================

const profileImageFile = document.getElementById("profileImageFile");
const overviewProfileImage = document.getElementById("overviewProfileImage");
const imageMessage = document.getElementById("imageMessage");

if (profileImageFile && overviewProfileImage && imageMessage) {

    const savedImage = localStorage.getItem("antonyProfileImage");

    if (savedImage) {
        overviewProfileImage.src = savedImage;
    }

    profileImageFile.addEventListener("change", event => {

        const file = event.target.files[0];

        imageMessage.textContent = "";

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            showMessage(imageMessage, "Please select a valid image.", true);
            profileImageFile.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            showMessage(imageMessage, "Image must be smaller than 2 MB.", true);
            profileImageFile.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {

            try {

                localStorage.setItem("antonyProfileImage", reader.result);

                overviewProfileImage.src = reader.result;

                showMessage(imageMessage, "Image saved in this browser only.");

            } catch (error) {
                showMessage(imageMessage, "Unable to save image.", true);
            }
        };

        reader.readAsDataURL(file);
    });
}

// =============================================
// CV PDF PREVIEW
// =============================================

const cvFileInput = document.getElementById("cvFile");
const cvMessage = document.getElementById("cvMessage");
const cvFilePreview = document.getElementById("cvFilePreview");

if (cvFileInput && cvMessage && cvFilePreview) {

    cvFileInput.addEventListener("change", () => {

        cvMessage.textContent = "";
        cvFilePreview.replaceChildren();

        const file = cvFileInput.files[0];

        if (!file) return;

        if (
            file.type !== "application/pdf" ||
            !file.name.toLowerCase().endsWith(".pdf")
        ) {
            showMessage(cvMessage, "Please select a PDF file.", true);
            cvFileInput.value = "";
            return;
        }

        const preview = document.createElement("div");
        preview.className = "cv-file-preview";

        const title = document.createElement("h3");
        title.textContent = "Selected CV";

        const filename = document.createElement("p");
        filename.textContent = "Filename: " + file.name;

        const filesize = document.createElement("p");
        filesize.textContent = "Size: " + (file.size / 1024).toFixed(1) + " KB";

        preview.appendChild(title);
        preview.appendChild(filename);
        preview.appendChild(filesize);

        cvFilePreview.appendChild(preview);

        showMessage(cvMessage, "PDF selected. It has not been uploaded.");
    });
}

// =============================================
// DASHBOARD INITIALIZATION
// =============================================

console.log("Antony Nganda Firestore Admin Dashboard initialized.");
    
