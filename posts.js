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

// Global variables
let allPosts = [];
let filteredPosts = [];

// DOM elements
const postsContainer = document.getElementById("postsContainer");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const refreshBtn = document.getElementById("refreshBtn");
const networkStatus = document.getElementById("networkStatus");

// Initialize the posts page
initializePostsPage();

// Function to initialize the posts page
async function initializePostsPage() {
  // Set up network status monitoring
  setupNetworkMonitoring();

  // Set up event listeners
  setupEventListeners();

  // Fetch and display posts
  await fetchAndDisplayPosts();
}

// Network status monitoring
function setupNetworkMonitoring() {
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

// Set up event listeners
function setupEventListeners() {
  // Search functionality
  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    filterPosts(searchTerm, filterSelect.value);
  });

  // Filter functionality
  filterSelect.addEventListener("change", (e) => {
    const filter = e.target.value;
    filterPosts(searchInput.value.toLowerCase(), filter);
  });

  // Refresh button
  refreshBtn.addEventListener("click", async () => {
    refreshBtn.disabled = true;
    refreshBtn.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> Refreshing...';

    await fetchAndDisplayPosts();

    refreshBtn.disabled = false;
    refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh';
  });
}

// API Functions
async function fetchAndDisplayPosts() {
  try {
    showLoadingState();
    const posts = await fetchPosts();
    allPosts = posts;
    filteredPosts = posts;
    displayPosts(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
    showOfflineMessage();
  }
}

async function fetchPosts() {
  const response = await fetch(`${API_BASE_URL}${POSTS_ENDPOINT}`);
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

// Filter posts based on search term and user filter
function filterPosts(searchTerm, userFilter) {
  let filtered = allPosts;

  // Filter by search term
  if (searchTerm) {
    filtered = filtered.filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm) ||
        post.body.toLowerCase().includes(searchTerm)
    );
  }

  // Filter by user ID
  if (userFilter !== "all") {
    filtered = filtered.filter((post) => post.userId.toString() === userFilter);
  }

  filteredPosts = filtered;
  displayPosts(filtered);
}

// Display posts
function displayPosts(posts) {
  if (!postsContainer) return;

  postsContainer.innerHTML = "";

  if (posts.length === 0) {
    postsContainer.innerHTML = `
      <div class="no-posts">
        <i class="fas fa-search"></i>
        <h3>No posts found</h3>
        <p>Try adjusting your search or filter criteria</p>
      </div>
    `;
    return;
  }

  posts.forEach((post) => {
    const postCard = document.createElement("div");
    postCard.className = "post-card";

    postCard.innerHTML = `
      <div class="post-content">
        <div class="post-header">
          <h3 class="post-title">${post.title}</h3>
          <div class="post-badge">
            <i class="fas fa-user"></i>
            <span>User ${post.userId}</span>
          </div>
        </div>
        <p class="post-body">${post.body}</p>
        <div class="post-meta">
          <span class="post-id">Post #${post.id}</span>
          <span class="post-user">User ID: ${post.userId}</span>
        </div>
        <div class="post-actions">
          <button class="action-btn" onclick="viewPost(${post.id})">
            <i class="fas fa-eye"></i> View
          </button>
          <button class="action-btn" onclick="sharePost(${post.id})">
            <i class="fas fa-share"></i> Share
          </button>
        </div>
      </div>
    `;

    postsContainer.appendChild(postCard);
  });
}

// Show loading state
function showLoadingState() {
  if (!postsContainer) return;

  postsContainer.innerHTML = `
    <div class="loading-container">
      <div class="loading-spinner"></div>
      <p>Loading posts...</p>
    </div>
  `;
}

// Show offline message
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

// Post actions
function viewPost(postId) {
  alert(
    `Viewing post #${postId}\nThis would open a detailed view of the post.`
  );
}

function sharePost(postId) {
  if (navigator.share) {
    navigator.share({
      title: `Post #${postId}`,
      text: "Check out this interesting post!",
      url: window.location.href,
    });
  } else {
    // Fallback for browsers that don't support Web Share API
    alert(`Sharing post #${postId}\nThis would open sharing options.`);
  }
}
