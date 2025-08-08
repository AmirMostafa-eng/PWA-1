// Service Worker Registration
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((registration) => {
        console.log("Service Worker registered successfully:", registration);
      })
      .catch((error) => {
        console.log("Service Worker registration failed:", error);
      });
  });
}

// API Configuration
const API_BASE_URL = "https://jsonplaceholder.typicode.com";
const POSTS_ENDPOINT = "/posts";

// Sample projects data
const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A responsive portfolio website built with HTML, CSS, and JavaScript.",
    image: "https://via.placeholder.com/400x250?text=Portfolio",
    tags: ["web", "design"],
    link: "#",
  },
  {
    id: 2,
    title: "E-commerce App",
    description: "Mobile e-commerce application with React Native.",
    image: "https://via.placeholder.com/400x250?text=E-commerce",
    tags: ["mobile"],
    link: "#",
  },
  {
    id: 3,
    description: "Task management system with user authentication.",
    title: "Task Manager",
    image: "https://via.placeholder.com/400x250?text=Task+Manager",
    tags: ["web"],
    link: "#",
  },
  {
    id: 4,
    title: "UI Design System",
    description: "Custom design system with reusable components.",
    image: "https://via.placeholder.com/400x250?text=Design+System",
    tags: ["design"],
    link: "#",
  },
  {
    id: 5,
    title: "Weather App",
    description: "Real-time weather application with API integration.",
    image: "https://via.placeholder.com/400x250?text=Weather+App",
    tags: ["web", "mobile"],
    link: "#",
  },
  {
    id: 6,
    title: "Social Media Dashboard",
    description: "Analytics dashboard for social media metrics.",
    image: "https://via.placeholder.com/400x250?text=Dashboard",
    tags: ["web", "design"],
    link: "#",
  },
];

// DOM elements
const projectsContainer = document.getElementById("projectsContainer");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const postsContainer = document.getElementById("postsContainer");

// Initialize the application
initializeApp();

// Function to initialize the application
async function initializeApp() {
  // Display all projects initially
  displayProjects(projects);

  // Set up network status monitoring
  setupNetworkMonitoring();

  // Fetch and display posts
  await fetchAndDisplayPosts();
}

// Network status monitoring
function setupNetworkMonitoring() {
  const networkStatus = document.getElementById("networkStatus");

  function updateNetworkStatus() {
    if (navigator.onLine) {
      networkStatus.innerHTML =
        '<i class="fas fa-wifi"></i><span>Online</span>';
      networkStatus.className = "network-status online";
    } else {
      networkStatus.innerHTML =
        '<i class="fas fa-wifi-slash"></i><span>Offline</span>';
      networkStatus.className = "network-status offline";
    }
  }

  // Initial status
  updateNetworkStatus();

  // Listen for online/offline events
  window.addEventListener("online", updateNetworkStatus);
  window.addEventListener("offline", updateNetworkStatus);
}

// Filter projects based on search input
searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filteredProjects = projects.filter(
    (project) =>
      project.title.toLowerCase().includes(searchTerm) ||
      project.description.toLowerCase().includes(searchTerm)
  );
  displayProjects(filteredProjects);
});

// Filter projects by category
filterSelect.addEventListener("change", (e) => {
  const filter = e.target.value;
  if (filter === "all") {
    displayProjects(projects);
  } else {
    const filteredProjects = projects.filter((project) =>
      project.tags.includes(filter)
    );
    displayProjects(filteredProjects);
  }
});

// Function to display projects
function displayProjects(projectsToDisplay) {
  projectsContainer.innerHTML = "";

  if (projectsToDisplay.length === 0) {
    projectsContainer.innerHTML =
      '<p class="no-projects">No projects found.</p>';
    return;
  }

  projectsToDisplay.forEach((project) => {
    const projectCard = document.createElement("div");
    projectCard.className = "project-card";

    projectCard.innerHTML = `
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tags">
          ${project.tags
            .map((tag) => `<span class="project-tag">${tag}</span>`)
            .join("")}
        </div>
      </div>
    `;

    projectCard.addEventListener("click", () => {
      // You can add functionality to view project details
      console.log(`Project ${project.id} clicked`);
    });

    projectsContainer.appendChild(projectCard);
  });
}

// API Functions
async function fetchAndDisplayPosts() {
  try {
    showLoadingState();
    const posts = await fetchPosts();
    displayPosts(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
    showOfflineMessage();
  }
}

async function fetchPosts() {
  const response = await fetch(`${API_BASE_URL}${POSTS_ENDPOINT}?_limit=10`);
  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  const data = await response.json();

  // Check if the response is an offline message
  if (data.status === "offline" || data.message) {
    throw new Error("Offline");
  }

  return data;
}

function displayPosts(posts) {
  if (!postsContainer) return;

  postsContainer.innerHTML = "";

  posts.forEach((post) => {
    const postCard = document.createElement("div");
    postCard.className = "post-card";

    postCard.innerHTML = `
      <div class="post-content">
        <h3 class="post-title">${post.title}</h3>
        <p class="post-body">${post.body}</p>
        <div class="post-meta">
          <span class="post-id">Post #${post.id}</span>
          <span class="post-user">User ID: ${post.userId}</span>
        </div>
      </div>
    `;

    postsContainer.appendChild(postCard);
  });
}

function showLoadingState() {
  if (!postsContainer) return;

  postsContainer.innerHTML = `
    <div class="loading-container">
      <div class="loading-spinner"></div>
      <p>Loading posts...</p>
    </div>
  `;
}

function showOfflineMessage() {
  if (!postsContainer) return;

  postsContainer.innerHTML = `
    <div class="offline-message">
      <div class="offline-icon">
        <i class="fas fa-wifi-slash"></i>
      </div>
      <h3>Connection Lost</h3>
      <p>You are currently offline. Please check your internet connection and try again.</p>
      <button onclick="fetchAndDisplayPosts()" class="retry-btn">
        <i class="fas fa-redo"></i> Retry
      </button>
    </div>
  `;
}
