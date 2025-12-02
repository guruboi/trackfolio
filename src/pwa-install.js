// PWA Install functionality
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent the mini-infobar from appearing on mobile
  e.preventDefault();
  // Stash the event so it can be triggered later
  deferredPrompt = e;
  // Show install button or banner
  showInstallButton();
});

function showInstallButton() {
  const banner = document.createElement('div');
  banner.className = 'pwa-install-banner';
  banner.id = 'pwa-install-banner';
  banner.innerHTML = `
    <p>Install Trackfolio app for offline access</p>
    <button id="install-btn">Install</button>
    <button id="dismiss-btn">Dismiss</button>
  `;
  
  document.body.appendChild(banner);
  
  // Show the banner
  setTimeout(() => {
    banner.classList.add('show');
  }, 1000);
  
  // Handle install button click
  document.getElementById('install-btn').addEventListener('click', async () => {
    // Hide the install banner
    banner.classList.remove('show');
    setTimeout(() => {
      banner.remove();
    }, 300);
    
    // Show the install prompt
    deferredPrompt.prompt();
    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    // Optionally, send analytics event with outcome of prompt
    if (outcome === 'accepted') {
      console.log('User accepted the install prompt');
    } else {
      console.log('User dismissed the install prompt');
    }
    deferredPrompt = null;
  });
  
  // Handle dismiss button click
  document.getElementById('dismiss-btn').addEventListener('click', () => {
    banner.classList.remove('show');
    setTimeout(() => {
      banner.remove();
    }, 300);
  });
}

// Check if the app is running as a PWA
window.addEventListener('load', () => {
  // Check if running standalone
  if (window.matchMedia('(display-mode: standalone)').matches) {
    console.log('App is running in standalone mode');
  }
  
  // Listen for app installed event
  window.addEventListener('appinstalled', () => {
    console.log('Trackfolio was installed');
  });
});