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

// Display all projects initially
displayProjects(projects);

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
