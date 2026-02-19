/**
 * Real-Time Alert System
 * Handles browser notifications, sound alerts, and alert management
 */

class AlertSystem {
  constructor() {
    this.sounds = {
      critical: null,
      warning: null,
      info: null,
      success: null
    };
    this.alertHistory = [];
    this.alertRules = [];
    this.notificationsEnabled = false;
    this.soundsEnabled = true;
    
    this.init();
  }

  /**
   * Initialize alert system
   */
  async init() {
    // Request notification permission
    await this.requestNotificationPermission();
    
    // Load sound files
    this.loadSounds();
    
    // Load saved preferences
    this.loadPreferences();
    
    // Setup alert rules
    this.setupDefaultRules();
    
    console.log('🔔 Alert System initialized');
  }

  /**
   * Request browser notification permission
   */
  async requestNotificationPermission() {
    if ('Notification' in window) {
      if (Notification.permission === 'default') {
        const permission = await Notification.requestPermission();
        this.notificationsEnabled = permission === 'granted';
      } else {
        this.notificationsEnabled = Notification.permission === 'granted';
      }
    }
  }

  /**
   * Load sound files
   */
  loadSounds() {
    // Create audio elements for different alert types
    this.sounds.critical = this.createSound(800, 0.3, 'square'); // Harsh beep
    this.sounds.warning = this.createSound(600, 0.2, 'sine'); // Medium beep
    this.sounds.info = this.createSound(400, 0.1, 'sine'); // Soft beep
    this.sounds.success = this.createSound(500, 0.15, 'sine'); // Pleasant beep
  }

  /**
   * Create sound using Web Audio API
   */
  createSound(frequency, duration, type = 'sine') {
    return () => {
      if (!this.soundsEnabled) return;
      
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = frequency;
      oscillator.type = type;
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    };
  }

  /**
   * Setup default alert rules
   */
  setupDefaultRules() {
    this.alertRules = [
      {
        id: 'spoofing-critical',
        name: 'Critical Spoofing',
        condition: (data) => data.type === 'spoofing' && data.confidence >= 90,
        severity: 'critical',
        actions: ['notification', 'sound', 'toast', 'log']
      },
      {
        id: 'jamming-critical',
        name: 'Critical Jamming',
        condition: (data) => data.type === 'jamming' && data.confidence >= 90,
        severity: 'critical',
        actions: ['notification', 'sound', 'toast', 'log']
      },
      {
        id: 'spoofing-warning',
        name: 'Spoofing Warning',
        condition: (data) => data.type === 'spoofing' && data.confidence >= 60,
        severity: 'warning',
        actions: ['toast', 'sound', 'log']
      },
      {
        id: 'jamming-warning',
        name: 'Jamming Warning',
        condition: (data) => data.type === 'jamming' && data.confidence >= 60,
        severity: 'warning',
        actions: ['toast', 'sound', 'log']
      },
      {
        id: 'signal-degraded',
        name: 'Signal Degraded',
        condition: (data) => data.type === 'signal_quality' && data.value < 30,
        severity: 'warning',
        actions: ['toast', 'log']
      }
    ];
  }

  /**
   * Process alert based on rules
   */
  processAlert(data) {
    const matchedRules = this.alertRules.filter(rule => rule.condition(data));
    
    matchedRules.forEach(rule => {
      const alert = {
        id: Date.now() + Math.random(),
        timestamp: new Date(),
        rule: rule.name,
        severity: rule.severity,
        data: data,
        acknowledged: false
      };
      
      // Add to history
      this.alertHistory.unshift(alert);
      if (this.alertHistory.length > 100) {
        this.alertHistory.pop();
      }
      
      // Execute actions
      rule.actions.forEach(action => {
        this.executeAction(action, alert);
      });
      
      // Trigger custom event
      this.triggerAlertEvent(alert);
    });
  }

  /**
   * Execute alert action
   */
  executeAction(action, alert) {
    switch (action) {
      case 'notification':
        this.sendBrowserNotification(alert);
        break;
      case 'sound':
        this.playSound(alert.severity);
        break;
      case 'toast':
        this.showToast(alert);
        break;
      case 'log':
        this.logAlert(alert);
        break;
    }
  }

  /**
   * Send browser notification
   */
  sendBrowserNotification(alert) {
    if (!this.notificationsEnabled) return;
    
    const icons = {
      critical: '🚨',
      warning: '⚠️',
      info: 'ℹ️',
      success: '✅'
    };
    
    const title = `${icons[alert.severity]} ${alert.rule}`;
    const body = this.formatAlertMessage(alert);
    
    const notification = new Notification(title, {
      body: body,
      icon: 'sentinel-logo.svg',
      badge: 'sentinel-logo.svg',
      tag: alert.id,
      requireInteraction: alert.severity === 'critical',
      vibrate: alert.severity === 'critical' ? [200, 100, 200] : [100]
    });
    
    notification.onclick = () => {
      window.focus();
      this.acknowledgeAlert(alert.id);
      notification.close();
    };
  }

  /**
   * Play alert sound
   */
  playSound(severity) {
    if (this.sounds[severity]) {
      this.sounds[severity]();
    }
  }

  /**
   * Show toast notification
   */
  showToast(alert) {
    const severityMap = {
      critical: 'danger',
      warning: 'warning',
      info: 'info',
      success: 'success'
    };
    
    const message = this.formatAlertMessage(alert);
    
    if (typeof SentinelUI !== 'undefined') {
      SentinelUI.showToast(message, severityMap[alert.severity], 7000);
    }
  }

  /**
   * Log alert
   */
  logAlert(alert) {
    console.log(`[ALERT] ${alert.severity.toUpperCase()}: ${alert.rule}`, alert.data);
  }

  /**
   * Format alert message
   */
  formatAlertMessage(alert) {
    const { data } = alert;
    
    if (data.type === 'spoofing' || data.type === 'jamming') {
      const location = data.location ? ` in ${data.location}` : '';
      return `${data.type.toUpperCase()} detected${location} (${data.confidence}% confidence)`;
    }
    
    if (data.type === 'signal_quality') {
      return `Signal quality degraded to ${data.value}%`;
    }
    
    return `Alert: ${alert.rule}`;
  }

  /**
   * Trigger custom alert event
   */
  triggerAlertEvent(alert) {
    const event = new CustomEvent('gpswise-alert', {
      detail: alert
    });
    window.dispatchEvent(event);
  }

  /**
   * Acknowledge alert
   */
  acknowledgeAlert(alertId) {
    const alert = this.alertHistory.find(a => a.id === alertId);
    if (alert) {
      alert.acknowledged = true;
      alert.acknowledgedAt = new Date();
    }
  }

  /**
   * Get alert history
   */
  getAlertHistory(filter = {}) {
    let filtered = this.alertHistory;
    
    if (filter.severity) {
      filtered = filtered.filter(a => a.severity === filter.severity);
    }
    
    if (filter.acknowledged !== undefined) {
      filtered = filtered.filter(a => a.acknowledged === filter.acknowledged);
    }
    
    if (filter.since) {
      filtered = filtered.filter(a => a.timestamp >= filter.since);
    }
    
    return filtered;
  }

  /**
   * Clear alert history
   */
  clearAlertHistory() {
    this.alertHistory = [];
  }

  /**
   * Add custom alert rule
   */
  addAlertRule(rule) {
    this.alertRules.push({
      id: rule.id || `custom-${Date.now()}`,
      name: rule.name,
      condition: rule.condition,
      severity: rule.severity || 'info',
      actions: rule.actions || ['toast', 'log']
    });
  }

  /**
   * Remove alert rule
   */
  removeAlertRule(ruleId) {
    this.alertRules = this.alertRules.filter(r => r.id !== ruleId);
  }

  /**
   * Toggle sounds
   */
  toggleSounds(enabled) {
    this.soundsEnabled = enabled;
    this.savePreferences();
  }

  /**
   * Toggle notifications
   */
  async toggleNotifications(enabled) {
    if (enabled && Notification.permission !== 'granted') {
      await this.requestNotificationPermission();
    }
    this.notificationsEnabled = enabled && Notification.permission === 'granted';
    this.savePreferences();
  }

  /**
   * Save preferences
   */
  savePreferences() {
    localStorage.setItem('gpswise-alert-preferences', JSON.stringify({
      soundsEnabled: this.soundsEnabled,
      notificationsEnabled: this.notificationsEnabled
    }));
  }

  /**
   * Load preferences
   */
  loadPreferences() {
    const saved = localStorage.getItem('gpswise-alert-preferences');
    if (saved) {
      const prefs = JSON.parse(saved);
      this.soundsEnabled = prefs.soundsEnabled !== false;
      this.notificationsEnabled = prefs.notificationsEnabled && Notification.permission === 'granted';
    }
  }

  /**
   * Test alert system
   */
  testAlert(severity = 'info') {
    this.processAlert({
      type: 'test',
      confidence: 100,
      location: 'Test Location',
      message: 'This is a test alert'
    });
  }
}

// Create global instance
const alertSystem = new AlertSystem();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AlertSystem;
}
