# Trackfolio - Portfolio Tracker PWA

Trackfolio is a Progressive Web Application for tracking and managing investment portfolios. Built with React, it provides a seamless experience across all devices with offline capabilities.

## Features

- **Portfolio Management**: Create and manage multiple investment portfolios
- **Asset Tracking**: Add and track individual assets within portfolios
- **PWA Capabilities**: 
  - Installable on mobile and desktop
  - Works offline with cached data
  - Push notifications ready
  - Responsive design
- **Local Storage**: Data persists between sessions
- **Modern UI**: Clean, intuitive interface

## Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open your browser to http://localhost:3000

## Building for Production

To build the application for production:

```bash
npm run build
```

This creates a `dist` folder with the production-ready application.

## PWA Features

The application includes all essential PWA features:

- Service worker for offline functionality
- Web App Manifest for installability
- Responsive design for all screen sizes
- App-like experience

## Technologies Used

- React 18
- Vite (build tool)
- Service Worker API
- LocalStorage API
- Web App Manifest
- CSS Grid/Flexbox for responsive design

## How to Install as PWA

On mobile devices, you'll see an install banner. On desktop Chrome, click the install icon in the address bar to install the application to your desktop.