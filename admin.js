// ============================
// ADMIN DASHBOARD JAVASCRIPT
// ============================




// NAVIGATION

const navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        sidebar.classList.remove("open");

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// DASHBOARD COUNTERS

document.getElementById("projectCount").textContent = "2";
document.getElementById("skillCount").textContent = "8";


// MOBILE OUTSIDE CLICK

document.addEventListener("click", (event) => {

    if (
        window.innerWidth <= 768 &&
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {
        sidebar.classList.remove("open");
    }

});


// ============================
// PROFILE MANAGEMENT
// ============================

const profileForm = document.getElementById("profileForm");

const adminName = document.getElementById("adminName");
const adminTitle = document.getElementById("adminTitle");
const adminEmail = document.getElementById("adminEmail");
const adminBio = document.getElementById("adminBio");

const profileMessage = document.getElementById("profileMessage");


// Default profile data

const defaultProfile = {
    name: "Antony Nganda",
    title: "Software Engineer | Web Designer | IT Support",
    email: "antonynganda563@gmail.com",
    bio: "BSc Computer Science graduate from Chuka University."
};


// Load profile from browser storage

function loadProfile() {

    const savedProfile = localStorage.getItem("antonyProfile");

    const profile = savedProfile
        ? JSON.parse(savedProfile)
        : defaultProfile;

    adminName.value = profile.name;
    adminTitle.value = profile.title;
    adminEmail.value = profile.email;
    adminBio.value = profile.bio;

}


// Save profile

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const profile = {
        name: adminName.value.trim(),
        title: adminTitle.value.trim(),
        email: adminEmail.value.trim(),
        bio: adminBio.value.trim()
    };

    localStorage.setItem(
        "antonyProfile",
        JSON.stringify(profile)
    );

    profileMessage.textContent =
        "Profile saved successfully in this browser!";

    setTimeout(() => {
        profileMessage.textContent = "";
    }, 4000);

});


// Initialize

loadProfile();

console.log("Antony Nganda Admin Dashboard initialized.");
// ============================
// PROJECT MANAGEMENT
// ============================

const projectForm = document.getElementById("projectForm");

const projectName = document.getElementById("projectName");
const projectDescription = document.getElementById("projectDescription");
const projectTech = document.getElementById("projectTech");
const projectGithub = document.getElementById("projectGithub");
const projectDemo = document.getElementById("projectDemo");

const projectsList = document.getElementById("projectsList");
const projectMessage = document.getElementById("projectMessage");


// Load saved projects

function getProjects() {

    try {
        return JSON.parse(localStorage.getItem("antonyProjects")) || [];
    } catch (error) {
        return [];
    }

}


// Save projects

function saveProjects(projects) {

    localStorage.setItem(
        "antonyProjects",
        JSON.stringify(projects)
    );

}


// Display projects

function displayProjects() {

    const projects = getProjects();

    projectsList.replaceChildren();

    document.getElementById("projectCount").textContent =
        projects.length;

    if (projects.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty-projects";
        empty.textContent = "No projects added yet.";

        projectsList.appendChild(empty);

        return;

    }


    projects.forEach((project, index) => {

        const card = document.createElement("div");

        card.className = "project-item";


        // Project title

        const title = document.createElement("h3");

        title.textContent = project.name;

        card.appendChild(title);


        // Description

        const description = document.createElement("p");

        description.textContent = project.description;

        card.appendChild(description);


        // Technologies

        const techContainer = document.createElement("div");

        techContainer.className = "project-tech";

        project.technologies.split(",").forEach(tech => {

            const tag = document.createElement("span");

            tag.className = "tech-tag";
            tag.textContent = tech.trim();

            techContainer.appendChild(tag);

        });

        card.appendChild(techContainer);


        // Links

        const links = document.createElement("div");

        links.className = "project-links";


        if (project.github) {

            const githubLink = document.createElement("a");

            githubLink.href = project.github;
            githubLink.textContent = "GitHub";
            githubLink.target = "_blank";
            githubLink.rel = "noopener noreferrer";

            links.appendChild(githubLink);

        }


        if (project.demo) {

            const demoLink = document.createElement("a");

            demoLink.href = project.demo;
            demoLink.textContent = "Live Demo";
            demoLink.target = "_blank";
            demoLink.rel = "noopener noreferrer";

            links.appendChild(demoLink);

        }

        card.appendChild(links);


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-project";
        deleteButton.textContent = "Delete Project";

        deleteButton.addEventListener("click", () => {

            const confirmed = confirm(
                "Are you sure you want to delete this project?"
            );

            if (!confirmed) return;

            const updatedProjects = getProjects();

            updatedProjects.splice(index, 1);

            saveProjects(updatedProjects);

            displayProjects();

        });


        card.appendChild(deleteButton);

        projectsList.appendChild(card);

    });

}


// Add project

projectForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const project = {

        name: projectName.value.trim(),

        description: projectDescription.value.trim(),

        technologies: projectTech.value.trim(),

        github: projectGithub.value.trim(),

        demo: projectDemo.value.trim()

    };


    // Save new project

    const projects = getProjects();

    projects.push(project);

    saveProjects(projects);


    // Reset form

    projectForm.reset();


    // Refresh projects

    displayProjects();


    // Success message

    projectMessage.textContent =
        "Project added successfully!";

    setTimeout(() => {

        projectMessage.textContent = "";

    }, 4000);

});


// Initialize project manager

displayProjects();
// ============================
// SKILLS MANAGEMENT
// ============================

const skillForm = document.getElementById("skillForm");

const skillNameInput = document.getElementById("skillName");

const skillCategoryInput = document.getElementById("skillCategory");

const skillsList = document.getElementById("skillsList");

const skillMessage = document.getElementById("skillMessage");


// Load skills from browser storage

function getSkills() {

    try {
        return JSON.parse(localStorage.getItem("antonySkills")) || [];
    } catch (error) {
        return [];
    }

}


// Save skills

function saveSkills(skills) {

    localStorage.setItem(
        "antonySkills",
        JSON.stringify(skills)
    );

}


// Display skills

function displaySkills() {

    const skills = getSkills();

    skillsList.replaceChildren();

    document.getElementById("skillCount").textContent =
        skills.length;


    if (skills.length === 0) {

        const empty = document.createElement("p");

        empty.className = "empty-projects";

        empty.textContent = "No skills added yet.";

        skillsList.appendChild(empty);

        return;

    }


    skills.forEach((skill, index) => {

        const card = document.createElement("div");

        card.className = "skill-item";


        // Skill information

        const info = document.createElement("div");

        info.className = "skill-info";


        const name = document.createElement("h3");

        name.textContent = skill.name;


        const category = document.createElement("span");

        category.className = "skill-category";

        category.textContent = skill.category;


        info.appendChild(name);

        info.appendChild(category);


        // Delete skill button

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-skill";

        deleteButton.textContent = "Delete";


        deleteButton.addEventListener("click", () => {

            if (!confirm("Delete this skill?")) return;

            const updatedSkills = getSkills();

            updatedSkills.splice(index, 1);

            saveSkills(updatedSkills);

            displaySkills();

        });


        card.appendChild(info);

        card.appendChild(deleteButton);

        skillsList.appendChild(card);

    });

}


// Add new skill

skillForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name = skillNameInput.value.trim();

    const category = skillCategoryInput.value;


    if (!name || !category) return;


    const skills = getSkills();


    // Prevent duplicate skill names

    const exists = skills.some(skill =>
        skill.name.toLowerCase() === name.toLowerCase()
    );


    if (exists) {

        skillMessage.textContent = "This skill already exists.";

        return;

    }


    skills.push({

        name: name,

        category: category

    });


    saveSkills(skills);


    skillForm.reset();

    displaySkills();


    skillMessage.textContent = "Skill added successfully!";


    setTimeout(() => {

        skillMessage.textContent = "";

    }, 4000);

});


// Initialize skills manager

displaySkills();
// ============================
// CV MANAGER
// ============================

const cvFileInput = document.getElementById("cvFile");

const cvMessage = document.getElementById("cvMessage");

const cvFilePreview = document.getElementById("cvFilePreview");


cvFileInput.addEventListener("change", function() {

    cvMessage.textContent = "";

    cvFilePreview.replaceChildren();

    const file = cvFileInput.files[0];

    if (!file) return;


    // Validate PDF selection

    if (
        file.type !== "application/pdf" ||
        !file.name.toLowerCase().endsWith(".pdf")
    ) {

        cvMessage.textContent = "Please select a PDF file.";

        cvFileInput.value = "";

        return;

    }


    // Preview selected file information

    const preview = document.createElement("div");

    preview.className = "cv-file-preview";


    const title = document.createElement("h3");

    title.textContent = "Selected CV";


    const filename = document.createElement("p");

    filename.textContent = "Filename: " + file.name;


    const filesize = document.createElement("p");

    filesize.textContent =
        "Size: " + (file.size / 1024).toFixed(1) + " KB";


    preview.appendChild(title);

    preview.appendChild(filename);

    preview.appendChild(filesize);


    cvFilePreview.appendChild(preview);


    cvMessage.textContent =
        "PDF selected for preview. It has not been published.";

});

// ============================
// PROFILE IMAGE PREVIEW
// ============================
// ============================
// PROFILE IMAGE SYNCHRONIZATION
// ============================
// ============================
// PROFILE IMAGE SYNCHRONIZATION
// ============================

const profileImageFile =
    document.getElementById("profileImageFile");

const overviewProfileImage =
    document.getElementById("overviewProfileImage");

const imageMessage =
    document.getElementById("imageMessage");


if (
    profileImageFile &&
    overviewProfileImage &&
    imageMessage
) {

    // Restore saved image

    const savedImage = localStorage.getItem("antonyProfileImage");

    if (savedImage) {
        overviewProfileImage.src = savedImage;
    }


    // Select new image

    profileImageFile.addEventListener("change", function(event) {

        const file = event.target.files[0];

        imageMessage.textContent = "";

        if (!file) return;


        if (!file.type.startsWith("image/")) {

            imageMessage.textContent =
                "Please select a valid image.";

            profileImageFile.value = "";

            return;

        }


        if (file.size > 2 * 1024 * 1024) {

            imageMessage.textContent =
                "Image must be smaller than 2 MB.";

            profileImageFile.value = "";

            return;

        }


        const reader = new FileReader();


        reader.onload = function() {

            try {

                localStorage.setItem(
                    "antonyProfileImage",
                    reader.result
                );

                // Update ONLY the top profile image

                overviewProfileImage.src = reader.result;

                imageMessage.textContent =
                    "Profile picture updated successfully!";

            } catch (error) {

                imageMessage.textContent =
                    "Unable to save image. Try a smaller image.";

            }

        };


        reader.onerror = function() {

            imageMessage.textContent =
                "Unable to read this image.";

        };


        reader.readAsDataURL(file);

    });

}

// ============================
// CONTACT MANAGEMENT
// ============================

const contactForm = document.getElementById("contactForm");

const contactEmail = document.getElementById("contactEmail");

const contactPhone = document.getElementById("contactPhone");

const contactGithub = document.getElementById("contactGithub");

const contactLinkedin = document.getElementById("contactLinkedin");

const contactMessage = document.getElementById("contactMessage");

const contactPreview = document.getElementById("contactPreview");


// Default contact information

const defaultContact = {

    email: "antonynganda563@gmail.com",

    phone: "",

    github: "https://github.com/antonynganda",

    linkedin: "https://www.linkedin.com/in/antony-nganda-94b819296/"

};


// Load saved contact information

function getContactInfo() {

    try {

        const saved = localStorage.getItem("antonyContact");

        return saved ? JSON.parse(saved) : defaultContact;

    } catch (error) {

        return defaultContact;

    }

}


// Display contact preview

function displayContactInfo() {

    const contact = getContactInfo();

    contactPreview.replaceChildren();


    const entries = [

        {
            label: "Email",
            value: contact.email,
            icon: "fa-envelope"
        },

        {
            label: "Phone",
            value: contact.phone,
            icon: "fa-phone"
        },

        {
            label: "GitHub",
            value: contact.github,
            icon: "fa-brands fa-github"
        },

        {
            label: "LinkedIn",
            value: contact.linkedin,
            icon: "fa-brands fa-linkedin"
        }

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


// Load data into form

function loadContactForm() {

    const contact = getContactInfo();

    contactEmail.value = contact.email || "";

    contactPhone.value = contact.phone || "";

    contactGithub.value = contact.github || "";

    contactLinkedin.value = contact.linkedin || "";

}


// Save contact information

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const contact = {

        email: contactEmail.value.trim(),

        phone: contactPhone.value.trim(),

        github: contactGithub.value.trim(),

        linkedin: contactLinkedin.value.trim()

    };


    localStorage.setItem(
        "antonyContact",
        JSON.stringify(contact)
    );


    displayContactInfo();


    contactMessage.textContent =
        "Contact information saved successfully!";


    setTimeout(() => {

        contactMessage.textContent = "";

    }, 4000);

});


// Initialize contact manager

loadContactForm();

displayContactInfo();

// ==============================
// RESPONSIVE SIDEBAR FIX
// ==============================

const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const menuToggle = document.getElementById("menuBtn");

if (sidebar && menuToggle) {

    function openSidebar() {
        sidebar.classList.add("active");
        sidebar.classList.add("open");

        if (sidebarBackdrop) {
            sidebarBackdrop.classList.add("active");
        }
    }

    function closeSidebar() {
        sidebar.classList.remove("active");
        sidebar.classList.remove("open");

        if (sidebarBackdrop) {
            sidebarBackdrop.classList.remove("active");
        }
    }

    menuToggle.addEventListener("click", function(event) {
        event.stopPropagation();

        if (
            sidebar.classList.contains("active") ||
            sidebar.classList.contains("open")
        ) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    if (sidebarBackdrop) {
        sidebarBackdrop.addEventListener("click", closeSidebar);
    }

    // Close sidebar when navigation links are clicked
    sidebar.querySelectorAll("nav a").forEach(link => {
        link.addEventListener("click", closeSidebar);
    });

    // Close sidebar when clicking outside
    document.addEventListener("click", function(event) {

        if (
            window.innerWidth <= 768 &&
            sidebar.classList.contains("active") &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeSidebar();
        }

    });

}

console.log("Admin Dashboard JavaScript loaded successfully.");
