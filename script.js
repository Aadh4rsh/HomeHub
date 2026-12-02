
// HOMEHUB PROJECT DATA

const projects = [
    {
        id: 1,
        title: "DIY Wall Decoration",
        category: "DIY",
        description: "Transform empty walls with affordable decorations.",
        materials: "Paint, brushes and decorations",
        cost: "£20 - £40",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
    },
    {
        id: 2,
        title: "Indoor Herb Garden",
        category: "Gardening",
        description: "Grow fresh herbs and plants in your kitchen.",
        materials: "Pots, soil, seeds and watering can",
        cost: "£10 - £25",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700"
    },
    {
        id: 3,
        title: "Bedroom Makeover",
        category: "Interior",
        description: "Make your bedroom feel spacious and comfortable.",
        materials: "Storage boxes, cushions and lighting",
        cost: "£30 - £60",
        image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=700"
    },
    {
        id: 4,
        title: "Wooden Wall Shelves",
        category: "DIY",
        description: "Create useful storage with attractive wall shelves.",
        materials: "Shelves, brackets, screws and tools",
        cost: "£15 - £35",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"
    },
    {
        id: 5,
        title: "Balcony Plant Corner",
        category: "Gardening",
        description: "Create a relaxing green balcony.",
        materials: "Pots, compost and plants",
        cost: "£20 - £50",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=700"
    }
];

// SELECT WEBSITE ELEMENTS

const categoryList = document.getElementById("category-list");
const projectList = document.getElementById("project-list");
const searchInput = document.getElementById("search-input");
const tipForm = document.getElementById("tip-form");
const detailsArea = document.getElementById("details-area");
const savedArea = document.getElementById("saved-area");
const noResults = document.getElementById("no-results");
const submissionMessage = document.getElementById("submission-message");
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

// CHECK REQUIRED HTML ELEMENTS

if (
    !categoryList ||
    !projectList ||
    !searchInput ||
    !tipForm ||
    !detailsArea ||
    !savedArea
) {
    console.error("HomeHub error: One or more required HTML elements are missing.");
} else {

// CATEGORY FILTERING

let selectedCategory = "All";

const categories = ["All", "DIY", "Gardening", "Interior"];

function displayCategories() {
    categoryList.innerHTML = "";

    categories.forEach(category => {
        const button = document.createElement("button");

        button.textContent = category;
        button.className = "category-button";

        if (category === selectedCategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            selectedCategory = category;
            displayCategories();
            displayProjects();
        });

        categoryList.appendChild(button);
    });
}

// DISPLAY PROJECT CARDS

function displayProjects() {
    projectList.innerHTML = "";
    detailsArea.innerHTML = "";

    const searchTerm = searchInput.value.toLowerCase();

    const filteredProjects = projects.filter(project => {
        const matchesCategory =
            selectedCategory === "All" ||
            project.category === selectedCategory;

        const matchesSearch =
            project.title.toLowerCase().includes(searchTerm) ||
            project.description.toLowerCase().includes(searchTerm) ||
            project.category.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    noResults.hidden = filteredProjects.length !== 0;

    filteredProjects.forEach(project => {
        const card = document.createElement("article");
        card.className = "project-card";

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.title;
        image.loading = "lazy";

        image.onerror = () => {
            image.alt = project.title + " image unavailable";
            image.style.display = "none";
        };

        const content = document.createElement("div");
        content.className = "card-content";

        const category = document.createElement("span");
        category.className = "card-category";
        category.textContent = project.category;

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const viewButton = document.createElement("button");
        viewButton.textContent = "View Details";
        viewButton.addEventListener("click", () => {
            showDetails(project);
        });

        const saveButton = document.createElement("button");
        saveButton.textContent = "Save Project";
        saveButton.addEventListener("click", () => {
            toggleBookmark(project.id);
        });

        actions.append(viewButton, saveButton);
        content.append(category, title, description, actions);
        card.append(image, content);

        projectList.appendChild(card);
    });

    updateBookmarkButtons();
}

// PROJECT DETAILS

function showDetails(project) {
    detailsArea.innerHTML = "";

    const details = document.createElement("div");
    details.className = "detail-card";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const materials = document.createElement("p");
    materials.textContent = "Materials: " + project.materials;

    const cost = document.createElement("p");
    cost.textContent = "Estimated cost: " + project.cost;

    const closeButton = document.createElement("button");
    closeButton.className = "primary-button";
    closeButton.textContent = "Close Details";
    closeButton.addEventListener("click", () => {
        detailsArea.innerHTML = "";
    });

    details.append(title, description, materials, cost, closeButton);
    detailsArea.appendChild(details);

    detailsArea.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

// BOOKMARKS - SAVED IN THIS BROWSER

let savedProjects = [];

try {
    savedProjects = JSON.parse(
        localStorage.getItem("homehubBookmarks")
    ) || [];
} catch (error) {
    savedProjects = [];
}

function updateBookmarkButtons() {
    const cards = projectList.querySelectorAll(".project-card");

    cards.forEach((card, index) => {
        const project = projects.filter(project => {
            const matchesCategory =
                selectedCategory === "All" ||
                project.category === selectedCategory;

            const term = searchInput.value.toLowerCase();

            return matchesCategory &&
                (
                    project.title.toLowerCase().includes(term) ||
                    project.description.toLowerCase().includes(term) ||
                    project.category.toLowerCase().includes(term)
                );
        })[index];

        if (!project) return;

        const button = card.querySelector(".card-actions button:last-child");

        if (savedProjects.includes(project.id)) {
            button.textContent = "Remove Saved";
        } else {
            button.textContent = "Save Project";
        }
    });
}

function toggleBookmark(id) {
    if (savedProjects.includes(id)) {
        savedProjects = savedProjects.filter(savedId => savedId !== id);
    } else {
        savedProjects.push(id);
    }

    localStorage.setItem(
        "homehubBookmarks",
        JSON.stringify(savedProjects)
    );

    displaySavedProjects();
    updateBookmarkButtons();
}

function displaySavedProjects() {
    savedArea.innerHTML = "";

    if (savedProjects.length === 0) {
        savedArea.textContent = "You haven't saved any projects yet.";
        return;
    }

    savedProjects.forEach(id => {
        const project = projects.find(item => item.id === id);

        if (!project) return;

        const item = document.createElement("div");
        item.className = "saved-item";

        const name = document.createElement("span");
        name.textContent = project.title;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            toggleBookmark(id);
        });

        item.append(name, removeButton);
        savedArea.appendChild(item);
    });
}

// SEARCH

searchInput.addEventListener("input", displayProjects);

// SHARE AN IDEA FORM

tipForm.addEventListener("submit", event => {
    event.preventDefault();

    const title = document.getElementById("tip-title").value.trim();
    const description = document.getElementById("tip-description").value.trim();

    if (!title || !description) {
        submissionMessage.textContent = "Please complete both fields.";
        return;
    }

    const newProject = {
        id: Date.now(),
        title: title,
        category: "DIY",
        description: description,
        materials: "Not specified",
        cost: "Not specified",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"
    };

    projects.unshift(newProject);

    selectedCategory = "All";
    searchInput.value = "";

    displayCategories();
    displayProjects();

    submissionMessage.textContent =
        "Thank you! Your idea has been added to the project list.";

    tipForm.reset();
});

// MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.textContent = "☰";
    });
});

// START HOMEHUB

displayCategories();
displayProjects();
displaySavedProjects();

}
