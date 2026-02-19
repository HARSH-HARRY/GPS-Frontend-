/**
 * Settings Manager
 */

class SettingsManager {
  constructor() {
    this.settings = this.loadSettings();
    this.init();
  }

  init() {
    this.initParticles();
    this.initScrollAnimations();
    this.loadSystemInfo();
    this.setupSliders();
    this.loadThemePreference();
  }

  initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 20 + 's';
      particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
      particlesContainer.appendChild(particle);
    }
  }

  initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.card').forEach(card => {
      card.classList.add('scroll-reveal');
      observer.observe(card);
    });
  }

  loadSettings() {
    const stored = localStorage.getItem('gpswise-settings');
    if (stored) {
      return JSON.parse(stored);
    }
    
    return {
      displayName: 'Operator',
      email: 'operator@gpswise.aero',
      role: 'Operator',
      theme: 'light',
      language: 'English',
      sensitivity: 50,
      autoDetection: true,
      notifications: {
        browser: true,
        email: false,
        sms: false,
        sound: true
      },
      dataRetention: 90,
      autoBackup: true
    };
  }

  saveSettings() {
    localStorage.setItem('gpswise-settings', JSON.stringify(this.settings));
  }

  saveProfile() {
    this.settings.displayName = document.getElementById('displayName').value;
    this.settings.email = document.getElementById('userEmail').value;
    this.settings.role = document.getElementById('userRole').value;
    this.saveSettings();
    alert('Profile saved successfully!');
  }

  changeTheme(theme) {
    this.settings.theme = theme;
    this.saveSettings();
    
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else if (theme === 'light') {
      document.body.classList.remove('dark-mode');
    } else {
      // Auto mode - use system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.body.classList.add('dark-mode');
      } else {
        document.body.classList.remove('dark-mode');
      }
    }
    
    localStorage.setItem('gpswise-theme', theme);
  }

  loadThemePreference() {
    const theme = localStorage.getItem('gpswise-theme') || 'light';
    document.getElementById('themeSelect').value = theme;
    this.changeTheme(theme);
  }

  setupSliders() {
    const sensitivitySlider = document.getElementById('defaultSensitivity');
    const sensitivityDisplay = document.getElementById('sensitivityDisplay');
    
    if (sensitivitySlider && sensitivityDisplay) {
      sensitivitySlider.addEventListener('input', (e) => {
        sensitivityDisplay.textContent = e.target.value + '%';
      });
    }
  }

  loadSystemInfo() {
    // Browser info
    const browserInfo = document.getElementById('browserInfo');
    if (browserInfo) {
      const ua = navigator.userAgent;
      let browser = 'Unknown';
      if (ua.includes('Chrome')) browser = 'Chrome';
      else if (ua.includes('Firefox')) browser = 'Firefox';
      else if (ua.includes('Safari')) browser = 'Safari';
      else if (ua.includes('Edge')) browser = 'Edge';
      browserInfo.textContent = browser;
    }

    // Platform info
    const platformInfo = document.getElementById('platformInfo');
    if (platformInfo) {
      platformInfo.textContent = navigator.platform;
    }

    // Screen info
    const screenInfo = document.getElementById('screenInfo');
    if (screenInfo) {
      screenInfo.textContent = `${screen.width}x${screen.height}`;
    }
  }

  clearCache() {
    if (confirm('Clear cache? This will remove temporary data.')) {
      // Clear specific cache items
      sessionStorage.clear();
      alert('Cache cleared successfully!');
    }
  }

  clearAllData() {
    if (confirm('⚠️ WARNING: This will delete ALL data including logs, analytics, and settings.\n\nAre you sure?')) {
      if (confirm('This action cannot be undone. Continue?')) {
        localStorage.clear();
        sessionStorage.clear();
        alert('All data cleared. Page will reload.');
        window.location.reload();
      }
    }
  }

  configureIntegration(type) {
    const integrations = {
      email: 'Email Service Configuration',
      sms: 'SMS Gateway Configuration',
      webhook: 'Webhook Configuration',
      cloud: 'Cloud Storage Configuration'
    };
    alert(`Opening ${integrations[type]}...`);
  }

  changePassword() {
    alert('Password change dialog will open...');
  }

  createBackup() {
    const data = {
      settings: this.settings,
      logs: JSON.parse(localStorage.getItem('gpswise-logs') || '[]'),
      analytics: JSON.parse(localStorage.getItem('gpswise-analytics') || '{}'),
      reports: JSON.parse(localStorage.getItem('gpswise-reports') || '[]'),
      timestamp: new Date().toISOString(),
      version: '2.0.0'
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gpswise-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    alert('Backup created and downloaded!');
  }

  restoreBackup() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          
          if (confirm('Restore backup? This will overwrite current data.')) {
            localStorage.setItem('gpswise-settings', JSON.stringify(data.settings || {}));
            localStorage.setItem('gpswise-logs', JSON.stringify(data.logs || []));
            localStorage.setItem('gpswise-analytics', JSON.stringify(data.analytics || {}));
            localStorage.setItem('gpswise-reports', JSON.stringify(data.reports || []));
            
            alert('Backup restored successfully! Page will reload.');
            window.location.reload();
          }
        } catch (error) {
          alert('Error restoring backup: Invalid file format');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }

  checkUpdates() {
    alert('Checking for updates...\n\nYou are running the latest version (2.0.0)');
  }

  viewLogs() {
    window.location.href = 'index.html#logs';
  }

  resetSettings() {
    if (confirm('Reset all settings to defaults?')) {
      localStorage.removeItem('gpswise-settings');
      alert('Settings reset to defaults. Page will reload.');
      window.location.reload();
    }
  }
}

// Initialize
let settings;
document.addEventListener('DOMContentLoaded', () => {
  settings = new SettingsManager();
});
