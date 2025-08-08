# PWA Profile Application

A Progressive Web Application (PWA) that demonstrates service worker implementation with API caching and offline functionality.

## Features

### 🚀 PWA Features

- **Service Worker**: Implements caching strategy for static assets and API responses
- **Offline Support**: Works offline with cached content and beautiful offline messages
- **Installable**: Can be installed as a native app on supported devices
- **Responsive Design**: Works seamlessly across all device sizes

### 📱 API Integration

- **JSONPlaceholder API**: Fetches posts from `https://jsonplaceholder.typicode.com/posts`
- **Smart Caching**: API responses are cached for offline access
- **Network Status**: Real-time network connectivity indicator
- **Graceful Degradation**: Beautiful offline messages when connection is lost
- **Search & Filter**: Search posts by title/content and filter by user ID
- **Refresh Functionality**: Manual refresh button with loading states

### 🎨 UI/UX Features

- **Modern Design**: Clean and professional interface
- **Loading States**: Animated loading spinners
- **Offline Messages**: User-friendly offline notifications with retry functionality
- **Network Indicator**: Visual network status indicator
- **Hover Effects**: Smooth animations and transitions

## File Structure

```
task1/
├── index.html          # Main page with posts section
├── about.html          # About page
├── contact.html        # Contact page
├── projects.html       # Posts page (renamed from projects)
├── main.js            # Main JavaScript with API integration
├── posts.js           # Posts page JavaScript with search/filter
├── sw.js              # Service Worker implementation
├── style.css          # Styling with responsive design
├── manifest.json      # PWA manifest
├── offline-message.json # Offline message template
└── images/icons/      # PWA icons
```

## Service Worker Features

### Caching Strategy

- **Static Assets**: HTML, CSS, JS, and images are cached on install
- **API Responses**: JSONPlaceholder API responses are cached for offline access
- **Version Control**: Cache versioning with automatic cleanup of old caches

### Offline Handling

- **API Fallback**: Returns cached API responses when offline
- **Offline Message**: Serves a beautiful offline message when API is unavailable
- **Graceful Degradation**: App continues to work with cached content

## How to Test

1. **Online Mode**: Open the app in a browser to see posts loading from the API
2. **Offline Mode**:
   - Open Developer Tools (F12)
   - Go to Network tab
   - Check "Offline" checkbox
   - Refresh the page to see offline functionality
3. **Install as PWA**:
   - Look for the install prompt in the browser
   - Or use "Add to Home Screen" option

## API Endpoints

- **Posts**: `https://jsonplaceholder.typicode.com/posts?_limit=10`
- **Offline Fallback**: `./offline-message.json`

## Browser Support

- Chrome 40+
- Firefox 44+
- Safari 11.1+
- Edge 17+

## Development

To run this PWA locally:

1. Clone the repository
2. Serve the files using a local server (required for service worker)
3. Open in a supported browser
4. Test offline functionality using browser dev tools

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- Service Worker API
- Fetch API
- PWA Manifest
- Font Awesome Icons
