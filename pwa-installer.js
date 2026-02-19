/**
 * PWA Installer
 * Handles PWA installation and service worker registration
 */

class PWAInstaller {
  constructor() {
    this.deferredPrompt = null;
    this.isInstalled = false;
    this.isStandalone = false;
    this.serviceWorkerRegistration = null;
    
    this.init();
  }

  /**
   * Initialize PWA installer
   */
  async init() {
    // Check if running as PWA
    this.checkStandaloneMode();
    
    // Register service worker
    await this.registerServiceWorker();
    
    // Setup install prompt
    this.setupInstallPrompt();
    
    // Check if already installed
    this.checkInstallation();
    
    console.log('📱 PWA Installer initialized');
  }

  /**
   * Check if running in standalone mode
   */
  checkStandaloneMode() {
    this.isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
                        window.navigator.standalone ||
                        document.referrer.includes('android-app://');
    
    if (this.isStandalone) {
      document.body.classList.add('pwa-standalone');
      console.log('📱 Running as PWA');
    }
  }

  /**
   * Register service worker
   */
  async registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      try {
        this.serviceWorkerRegistration = await navigator.serviceWorker.register('/service-worker.js');
        console.log('✅ Service Worker registered');
        
        // Check for updates
        this.serviceWorkerRegistration.addEventListener('updatefound', () => {
          const newWorker = this.serviceWorkerRegistration.installing;
          
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              this.showUpdateNotification();
            }
          });
        });
        
      } catch (error) {
        console.error('❌ Service Worker registration failed:', error);
      }
    }
  }

  /**
   * Setup install prompt
   */
  setupInstallPrompt() {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      this.showInstallButton();
    });
    
    window.addEventListener('appinstalled', () => {
      this.isInstalled = true;
      this.hideInstallButton();
      this.showInstalledNotification();
    });
  }

  /**
   * Show install button
   */
  showInstallButton() {
    // Create install button if it doesn't exist
    let installBtn = document.getElementById('pwa-install-btn');
    
    if (!installBtn) {
      installBtn = document.createElement('button');
      installBtn.id = 'pwa-install-btn';
      installBtn.className = 'sentinel-btn sentinel-btn-primary pwa-install-button';
      installBtn.innerHTML = `
        <i class="fas fa-download"></i>
        <span>Install App</span>
      `;
      installBtn.onclick = () => this.promptInstall();
      
      // Add to page
      document.body.appendChild(installBtn);
    }
    
    installBtn.style.display = 'flex';
  }

  /**
   * Hide install button
   */
  hideInstallButton() {
    const installBtn = document.getElementById('pwa-install-btn');
    if (installBtn) {
      installBtn.style.display = 'none';
    }
  }

  /**
   * Prompt user to install
   */
  async promptInstall() {
    if (!this.deferredPrompt) {
      console.log('Install prompt not available');
      return;
    }
    
    // Show install prompt
    this.deferredPrompt.prompt();
    
    // Wait for user response
    const { outcome } = await this.deferredPrompt.userChoice;
    
    console.log(`User ${outcome} the install prompt`);
    
    if (outcome === 'accepted') {
      this.hideInstallButton();
    }
    
    // Clear the prompt
    this.deferredPrompt = null;
  }

  /**
   * Check if app is installed
   */
  checkInstallation() {
    if (this.isStandalone) {
      this.isInstalled = true;
      this.hideInstallButton();
    }
  }

  /**
   * Show update notification
   */
  showUpdateNotification() {
    if (typeof SentinelUI !== 'undefined') {
      const notification = SentinelUI.showToast(
        'New version available! Click to update.',
        'info',
        10000
      );
      
      notification.style.cursor = 'pointer';
      notification.onclick = () => {
        this.updateApp();
        notification.remove();
      };
    }
  }

  /**
   * Show installed notification
   */
  showInstalledNotification() {
    if (typeof SentinelUI !== 'undefined') {
      SentinelUI.showToast(
        '✅ App installed successfully!',
        'success'
      );
    }
  }

  /**
   * Update app
   */
  updateApp() {
    if (this.serviceWorkerRegistration && this.serviceWorkerRegistration.waiting) {
      this.serviceWorkerRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
      
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    }
  }

  /**
   * Request push notification permission
   */
  async requestPushPermission() {
    if (!('Notification' in window)) {
      console.log('Notifications not supported');
      return false;
    }
    
    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      console.log('✅ Push notifications enabled');
      await this.subscribeToPush();
      return true;
    }
    
    return false;
  }

  /**
   * Subscribe to push notifications
   */
  async subscribeToPush() {
    if (!this.serviceWorkerRegistration) {
      console.log('Service Worker not registered');
      return;
    }
    
    try {
      const subscription = await this.serviceWorkerRegistration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: this.urlBase64ToUint8Array(
          'YOUR_PUBLIC_VAPID_KEY_HERE' // Replace with your VAPID key
        )
      });
      
      console.log('✅ Push subscription:', subscription);
      
      // Send subscription to server
      await this.sendSubscriptionToServer(subscription);
      
    } catch (error) {
      console.error('❌ Push subscription failed:', error);
    }
  }

  /**
   * Send subscription to server
   */
  async sendSubscriptionToServer(subscription) {
    // Implement server endpoint
    try {
      await fetch('/api/push-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscription)
      });
    } catch (error) {
      console.error('Failed to send subscription:', error);
    }
  }

  /**
   * Convert VAPID key
   */
  urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/\-/g, '+')
      .replace(/_/g, '/');
    
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    
    return outputArray;
  }

  /**
   * Check if online
   */
  isOnline() {
    return navigator.onLine;
  }

  /**
   * Setup online/offline handlers
   */
  setupOnlineHandlers() {
    window.addEventListener('online', () => {
      console.log('📶 Back online');
      if (typeof SentinelUI !== 'undefined') {
        SentinelUI.showToast('Back online', 'success');
      }
      this.syncOfflineData();
    });
    
    window.addEventListener('offline', () => {
      console.log('📵 Offline');
      if (typeof SentinelUI !== 'undefined') {
        SentinelUI.showToast('Working offline', 'warning');
      }
    });
  }

  /**
   * Sync offline data
   */
  async syncOfflineData() {
    if ('serviceWorker' in navigator && 'sync' in this.serviceWorkerRegistration) {
      try {
        await this.serviceWorkerRegistration.sync.register('sync-data');
        console.log('✅ Background sync registered');
      } catch (error) {
        console.error('❌ Background sync failed:', error);
      }
    }
  }

  /**
   * Get installation status
   */
  getStatus() {
    return {
      isInstalled: this.isInstalled,
      isStandalone: this.isStandalone,
      isOnline: this.isOnline(),
      canInstall: this.deferredPrompt !== null,
      serviceWorkerReady: this.serviceWorkerRegistration !== null
    };
  }
}

// Create global instance
const pwaInstaller = new PWAInstaller();

// Setup online/offline handlers
pwaInstaller.setupOnlineHandlers();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PWAInstaller;
}
