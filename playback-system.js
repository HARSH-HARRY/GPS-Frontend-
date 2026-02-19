/**
 * Historical Playback System
 * Replay past GPS data and threats with timeline controls
 */

class PlaybackSystem {
  constructor() {
    this.isPlaying = false;
    this.isPaused = false;
    this.currentTime = 0;
    this.duration = 0;
    this.playbackSpeed = 1;
    this.historicalData = [];
    this.playbackInterval = null;
    this.onUpdateCallback = null;
    
    this.init();
  }

  /**
   * Initialize playback system
   */
  init() {
    this.loadHistoricalData();
    console.log('⏯️ Playback System initialized');
  }

  /**
   * Load historical data
   */
  loadHistoricalData() {
    // Load from localStorage or generate sample data
    const saved = localStorage.getItem('gpswise-historical-data');
    if (saved) {
      this.historicalData = JSON.parse(saved);
    } else {
      this.generateSampleData();
    }
    
    if (this.historicalData.length > 0) {
      this.duration = this.historicalData[this.historicalData.length - 1].timestamp - 
                      this.historicalData[0].timestamp;
    }
  }

  /**
   * Generate sample historical data
   */
  generateSampleData() {
    const now = Date.now();
    const oneHour = 3600000;
    const data = [];
    
    // Generate 1 hour of data with 1-minute intervals
    for (let i = 0; i < 60; i++) {
      const timestamp = now - oneHour + (i * 60000);
      
      // Random GPS data
      data.push({
        timestamp,
        type: 'gps_data',
        latitude: 37.7749 + (Math.random() - 0.5) * 0.1,
        longitude: -122.4194 + (Math.random() - 0.5) * 0.1,
        signalStrength: Math.floor(Math.random() * 30) + 60,
        satellites: Math.floor(Math.random() * 4) + 8,
        accuracy: Math.random() * 5 + 2
      });
      
      // Random threats (10% chance)
      if (Math.random() > 0.9) {
        const threatType = Math.random() > 0.5 ? 'spoofing' : 'jamming';
        data.push({
          timestamp: timestamp + 30000,
          type: 'threat',
          threatType,
          confidence: Math.floor(Math.random() * 40) + 60,
          location: 'Sample Location'
        });
      }
    }
    
    this.historicalData = data.sort((a, b) => a.timestamp - b.timestamp);
    this.saveHistoricalData();
  }

  /**
   * Save historical data
   */
  saveHistoricalData() {
    localStorage.setItem('gpswise-historical-data', JSON.stringify(this.historicalData));
  }

  /**
   * Start playback
   */
  play() {
    if (this.isPlaying) return;
    
    this.isPlaying = true;
    this.isPaused = false;
    
    const updateInterval = 100; // Update every 100ms
    
    this.playbackInterval = setInterval(() => {
      this.currentTime += updateInterval * this.playbackSpeed;
      
      if (this.currentTime >= this.duration) {
        this.stop();
        return;
      }
      
      this.updatePlayback();
    }, updateInterval);
    
    this.triggerEvent('play');
  }

  /**
   * Pause playback
   */
  pause() {
    if (!this.isPlaying) return;
    
    this.isPaused = true;
    this.isPlaying = false;
    
    if (this.playbackInterval) {
      clearInterval(this.playbackInterval);
      this.playbackInterval = null;
    }
    
    this.triggerEvent('pause');
  }

  /**
   * Stop playback
   */
  stop() {
    this.isPlaying = false;
    this.isPaused = false;
    this.currentTime = 0;
    
    if (this.playbackInterval) {
      clearInterval(this.playbackInterval);
      this.playbackInterval = null;
    }
    
    this.triggerEvent('stop');
  }

  /**
   * Seek to specific time
   */
  seek(time) {
    this.currentTime = Math.max(0, Math.min(time, this.duration));
    this.updatePlayback();
    this.triggerEvent('seek', { time: this.currentTime });
  }

  /**
   * Seek to percentage
   */
  seekToPercent(percent) {
    const time = (percent / 100) * this.duration;
    this.seek(time);
  }

  /**
   * Set playback speed
   */
  setSpeed(speed) {
    this.playbackSpeed = speed;
    this.triggerEvent('speed-change', { speed });
  }

  /**
   * Skip forward
   */
  skipForward(seconds = 60) {
    this.seek(this.currentTime + (seconds * 1000));
  }

  /**
   * Skip backward
   */
  skipBackward(seconds = 60) {
    this.seek(this.currentTime - (seconds * 1000));
  }

  /**
   * Update playback
   */
  updatePlayback() {
    const startTime = this.historicalData[0].timestamp;
    const currentAbsoluteTime = startTime + this.currentTime;
    
    // Get data points around current time
    const currentData = this.historicalData.filter(d => 
      d.timestamp <= currentAbsoluteTime && 
      d.timestamp > currentAbsoluteTime - 60000 // Last minute
    );
    
    // Get current data point
    const currentPoint = this.historicalData.find(d => 
      Math.abs(d.timestamp - currentAbsoluteTime) < 30000
    );
    
    if (this.onUpdateCallback) {
      this.onUpdateCallback({
        currentTime: this.currentTime,
        duration: this.duration,
        percent: (this.currentTime / this.duration) * 100,
        currentData: currentPoint,
        recentData: currentData,
        timestamp: currentAbsoluteTime
      });
    }
    
    this.triggerEvent('update', {
      currentTime: this.currentTime,
      currentData: currentPoint
    });
  }

  /**
   * Set update callback
   */
  onUpdate(callback) {
    this.onUpdateCallback = callback;
  }

  /**
   * Get current state
   */
  getState() {
    return {
      isPlaying: this.isPlaying,
      isPaused: this.isPaused,
      currentTime: this.currentTime,
      duration: this.duration,
      speed: this.playbackSpeed,
      percent: (this.currentTime / this.duration) * 100
    };
  }

  /**
   * Format time for display
   */
  formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  /**
   * Add data point
   */
  addDataPoint(data) {
    this.historicalData.push({
      ...data,
      timestamp: data.timestamp || Date.now()
    });
    
    this.historicalData.sort((a, b) => a.timestamp - b.timestamp);
    
    if (this.historicalData.length > 0) {
      this.duration = this.historicalData[this.historicalData.length - 1].timestamp - 
                      this.historicalData[0].timestamp;
    }
    
    this.saveHistoricalData();
  }

  /**
   * Clear historical data
   */
  clearData() {
    this.stop();
    this.historicalData = [];
    this.duration = 0;
    this.currentTime = 0;
    this.saveHistoricalData();
  }

  /**
   * Export data
   */
  exportData(format = 'json') {
    if (format === 'json') {
      return JSON.stringify(this.historicalData, null, 2);
    }
    
    if (format === 'csv') {
      const headers = ['timestamp', 'type', 'data'];
      const rows = this.historicalData.map(d => [
        new Date(d.timestamp).toISOString(),
        d.type,
        JSON.stringify(d)
      ]);
      
      return [headers, ...rows].map(row => row.join(',')).join('\n');
    }
    
    return null;
  }

  /**
   * Import data
   */
  importData(data, format = 'json') {
    try {
      if (format === 'json') {
        this.historicalData = JSON.parse(data);
      }
      
      this.historicalData.sort((a, b) => a.timestamp - b.timestamp);
      
      if (this.historicalData.length > 0) {
        this.duration = this.historicalData[this.historicalData.length - 1].timestamp - 
                        this.historicalData[0].timestamp;
      }
      
      this.saveHistoricalData();
      return true;
    } catch (error) {
      console.error('Import failed:', error);
      return false;
    }
  }

  /**
   * Trigger custom event
   */
  triggerEvent(eventName, detail = {}) {
    const event = new CustomEvent(`playback-${eventName}`, {
      detail: { ...detail, state: this.getState() }
    });
    window.dispatchEvent(event);
  }
}

// Create global instance
const playbackSystem = new PlaybackSystem();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PlaybackSystem;
}
