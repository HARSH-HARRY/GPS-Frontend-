/**
 * GPSWise Aero - Professional Edition
 * Main Application Controller
 * Version: 2.0
 */

class GPSWiseAero {
  constructor() {
    // Core properties
    this.monitoring = false;
    this.interval = null;
    this.watchId = null;
    
    // Data storage
    this.charts = {};
    this.anomalies = [];
    this.logs = [];
    this.historicalData = [];
    this.devices = [];
    this.geofences = [];
    
    // Map properties
    this.map = null;
    this.marker = null;
    this.searchMarker = null;
    this.deviceMarkers = {};
    this.currentCountry = '';
    this.currentSearchLocation = null;
    this.monitoringZones = [];
    this.activeZone = null;
    
    // GPS Interference Database (known hotspots)
    this.interferenceHotspots = {
      'Russia': { spoofing: 85, jamming: 75, regions: ['Moscow', 'Crimea', 'Black Sea'] },
      'China': { spoofing: 80, jamming: 70, regions: ['South China Sea', 'Beijing', 'Shanghai'] },
      'Iran': { spoofing: 90, jamming: 85, regions: ['Tehran', 'Persian Gulf', 'Strait of Hormuz'] },
      'North Korea': { spoofing: 95, jamming: 90, regions: ['Pyongyang', 'DMZ', 'East Sea'] },
      'Syria': { spoofing: 75, jamming: 80, regions: ['Damascus', 'Aleppo', 'Mediterranean Coast'] },
      'Ukraine': { spoofing: 70, jamming: 75, regions: ['Donbas', 'Crimea', 'Eastern Border'] },
      'Israel': { spoofing: 65, jamming: 70, regions: ['Tel Aviv', 'Jerusalem', 'Gaza Border'] },
      'Egypt': { spoofing: 60, jamming: 65, regions: ['Sinai Peninsula', 'Suez Canal', 'Cairo'] },
      'Turkey': { spoofing: 55, jamming: 60, regions: ['Ankara', 'Istanbul', 'Syrian Border'] },
      'India': { spoofing: 50, jamming: 55, regions: ['Kashmir', 'Delhi', 'Mumbai'] },
      'Pakistan': { spoofing: 50, jamming: 55, regions: ['Islamabad', 'Karachi', 'Kashmir Border'] },
      'Libya': { spoofing: 65, jamming: 70, regions: ['Tripoli', 'Benghazi', 'Mediterranean Coast'] },
      'Yemen': { spoofing: 70, jamming: 75, regions: ['Sanaa', 'Aden', 'Red Sea'] },
      'Venezuela': { spoofing: 45, jamming: 50, regions: ['Caracas', 'Maracaibo', 'Caribbean Coast'] },
      'United States': { spoofing: 20, jamming: 15, regions: ['Military Bases', 'Test Ranges', 'Border Areas'] },
      'United Kingdom': { spoofing: 15, jamming: 10, regions: ['London', 'Military Facilities'] },
      'France': { spoofing: 15, jamming: 10, regions: ['Paris', 'Military Zones'] },
      'Germany': { spoofing: 10, jamming: 10, regions: ['Berlin', 'Military Areas'] },
      'Japan': { spoofing: 10, jamming: 10, regions: ['Tokyo', 'Military Bases'] },
      'South Korea': { spoofing: 25, jamming: 30, regions: ['Seoul', 'DMZ', 'Military Zones'] }
    };
    
    // Statistics
    this.statistics = {
      totalAnomalies: 0,
      spoofingCount: 0,
      jammingCount: 0,
      totalSignal: 0,
      signalCount: 0
    };
    
    // Settings
    this.currentProfile = 'civil';
    this.startTime = Date.now();
    
    // Initialize
    this.init();
  }
  
  /**
   * Initialize the application
   */
  async init() {
    try {
      this.loadTheme();
      this.initCharts();
      this.initMap();
      this.initDevices();
      this.loadSampleData();
      this.setupEventListeners();
      this.updateUptime();
      this.renderMonitoringZones();
      this.initParticles();
      this.initScrollAnimations();
      this.addLog("GPSWise Aero Professional initialized", "info");
      this.addLog("GPS Interference Database loaded: 20 countries tracked", "info");
      this.addLog("Advanced features enabled: Particles, Animations, Dark Mode", "info");
    } catch (error) {
      console.error("Initialization error:", error);
      this.showNotification("Failed to initialize application", "danger");
    }
  }
  
  /**
   * Initialize particle background
   */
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
  
  /**
   * Initialize scroll animations
   */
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
  
  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Profile badges
    document.querySelectorAll('.profile-badge').forEach(badge => {
      badge.addEventListener('click', (e) => {
        document.querySelectorAll('.profile-badge').forEach(b => b.classList.remove('active'));
        badge.classList.add('active');
        this.currentProfile = badge.dataset.profile;
        this.addLog(`Switched to ${badge.dataset.profile} profile`, 'info');
      });
    });
    
    // Sensitivity slider
    const sensitivitySlider = document.getElementById('sensitivity');
    if (sensitivitySlider) {
      sensitivitySlider.addEventListener('input', (e) => {
        document.getElementById('sensitivity-value').textContent = `${e.target.value}%`;
      });
    }
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Ctrl/Cmd + M: Start/Stop Monitoring
      if ((e.ctrlKey || e.metaKey) && e.key === 'm') {
        e.preventDefault();
        this.monitoring ? this.stopMonitoring() : this.startMonitoring();
      }
      
      // Ctrl/Cmd + R: Reset
      if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        this.resetSimulation();
      }
      
      // Ctrl/Cmd + S: Simulate Spoofing
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (this.monitoring) this.simulateAttack('spoofing');
      }
      
      // Ctrl/Cmd + J: Simulate Jamming
      if ((e.ctrlKey || e.metaKey) && e.key === 'j') {
        e.preventDefault();
        if (this.monitoring) this.simulateAttack('jamming');
      }
      
      // Ctrl/Cmd + E: Export Logs
      if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        this.exportLogs();
      }
      
      // Ctrl/Cmd + T: Toggle Theme
      if ((e.ctrlKey || e.metaKey) && e.key === 't') {
        e.preventDefault();
        this.toggleTheme();
      }
      
      // Ctrl/Cmd + F: Focus Search
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        const searchInput = document.getElementById('locationSearch');
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        }
      }
    });
    
    this.addLog("Event listeners and keyboard shortcuts initialized", "info");
  }
  
  /**
   * Theme Management
   */
  loadTheme() {
    const theme = localStorage.getItem('gpswise-theme') || 'light';
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      this.updateThemeUI('dark');
    } else {
      this.updateThemeUI('light');
    }
  }
  
  toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    const theme = isDark ? 'dark' : 'light';
    localStorage.setItem('gpswise-theme', theme);
    this.updateThemeUI(theme);
    this.showNotification(`Switched to ${theme} mode`, 'info');
  }
  
  updateThemeUI(theme) {
    const icon = document.getElementById('themeIcon');
    const text = document.getElementById('themeText');
    if (icon && text) {
      icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
      text.textContent = theme === 'dark' ? 'Dark' : 'Light';
    }
  }
  
  /**
   * Notification System
   */
  showNotification(message, type = 'info') {
    const container = document.getElementById('notificationContainer');
    if (!container) return;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
      success: 'fa-check-circle',
      warning: 'fa-exclamation-triangle',
      danger: 'fa-exclamation-circle',
      info: 'fa-info-circle'
    };
    
    notification.innerHTML = `
      <i class="fas ${icons[type]}"></i>
      <span>${message}</span>
      <i class="fas fa-times notification-close" onclick="this.parentElement.remove()"></i>
    `;
    
    container.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 5000);
  }
  
  /**
   * Logging System
   */
  addLog(message, level = "info") {
    const time = this.formatTime(new Date());
    const logObj = { time, level, message };
    this.logs.push(logObj);
    if (this.logs.length > 50) this.logs.shift();
    this.renderLogs();
  }
  
  renderLogs() {
    const container = document.getElementById('logs-container');
    if (!container) return;
    
    const searchTerm = document.getElementById('logSearch')?.value.toLowerCase() || '';
    let filtered = this.logs;
    
    if (searchTerm) {
      filtered = this.logs.filter(l => 
        l.message.toLowerCase().includes(searchTerm) || 
        l.level.toLowerCase().includes(searchTerm)
      );
    }
    
    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state"><i class="fas fa-search"></i><p>No logs match your search.</p></div>`;
      return;
    }
    
    container.innerHTML = '';
    filtered.forEach(l => {
      const entry = document.createElement("div");
      entry.className = "log-entry";
      entry.innerHTML = `
        <span class="log-time">[${l.time}]</span>
        <span class="log-level ${l.level}">${l.level.toUpperCase()}</span>
        <span>${l.message}</span>
      `;
      container.appendChild(entry);
    });
    container.scrollTop = container.scrollHeight;
  }
  
  /**
   * Statistics Management
   */
  updateStatistics() {
    this.updateElement('totalAnomalies', this.statistics.totalAnomalies);
    this.updateElement('spoofingCount', this.statistics.spoofingCount);
    this.updateElement('jammingCount', this.statistics.jammingCount);
    
    const avgSignal = this.statistics.signalCount > 0 
      ? Math.round(this.statistics.totalSignal / this.statistics.signalCount) 
      : 0;
    this.updateElement('avgSignal', avgSignal);
    
    const satelliteCount = this.charts.snr?.data?.datasets[0]?.data?.length || 0;
    this.updateElement('satelliteCount', satelliteCount);
  }
  
  updateUptime() {
    setInterval(() => {
      const uptime = Math.floor((Date.now() - this.startTime) / 1000 / 60 / 60);
      this.updateElement('uptime', `${uptime}h`);
    }, 60000);
  }
  
  /**
   * Utility Methods
   */
  updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  }
  
  formatTime(date) {
    return date.toTimeString().split(" ")[0];
  }
  
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }
  
  /**
   * Chart Initialization
   */
  initCharts() {
    // Signal Strength Chart
    const signalCtx = document.getElementById('signalChart');
    if (signalCtx) {
      this.charts.signal = new Chart(signalCtx, {
        type: 'line',
        data: {
          labels: [],
          datasets: [{
            label: 'Signal Strength (dBm)',
            data: [],
            borderColor: 'rgba(108, 92, 231, 1)',
            backgroundColor: 'rgba(108, 92, 231, 0.2)',
            tension: 0.4,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              ticks: { color: 'rgba(255, 255, 255, 0.7)' },
              grid: { color: 'rgba(255, 255, 255, 0.1)' }
            },
            x: {
              ticks: { color: 'rgba(255, 255, 255, 0.7)' },
              grid: { color: 'rgba(255, 255, 255, 0.1)' }
            }
          }
        }
      });
    }
    
    // SNR Chart
    const snrCtx = document.getElementById('snrChart');
    if (snrCtx) {
      this.charts.snr = new Chart(snrCtx, {
        type: 'bar',
        data: {
          labels: ['SV1', 'SV2', 'SV3', 'SV4', 'SV5', 'SV6', 'SV7', 'SV8'],
          datasets: [{
            label: 'SNR (dB)',
            data: [45, 42, 38, 41, 39, 44, 40, 43],
            backgroundColor: 'rgba(72, 219, 251, 0.6)',
            borderColor: 'rgba(72, 219, 251, 1)',
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 50,
              ticks: { color: 'rgba(255, 255, 255, 0.7)' },
              grid: { color: 'rgba(255, 255, 255, 0.1)' }
            },
            x: {
              ticks: { color: 'rgba(255, 255, 255, 0.7)' },
              grid: { color: 'rgba(255, 255, 255, 0.1)' }
            }
          }
        }
      });
    }
    
    this.addLog("Charts initialized", "info");
  }
  
  /**
   * Map Initialization
   */
  initMap() {
    const mapContainer = document.getElementById('map');
    if (!mapContainer || typeof L === 'undefined') {
      return;
    }
    
    // Initialize Leaflet map
    this.map = L.map('map').setView([37.7749, -122.4194], 10);
    
    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map);
    
    // Add current position marker
    this.marker = L.marker([37.7749, -122.4194], {
      icon: L.divIcon({
        className: 'custom-marker',
        html: '<i class="fas fa-plane" style="color: #6c5ce7; font-size: 24px;"></i>',
        iconSize: [30, 30]
      })
    }).addTo(this.map);
    
    this.addLog("Map initialized at San Francisco", "info");
  }
  
  /**
   * Device Management
   */
  initDevices() {
    this.devices = [
      { id: 1, name: 'Aircraft A320-001', lat: 37.7749, lon: -122.4194, status: 'online', type: 'aircraft' },
      { id: 2, name: 'Aircraft B737-002', lat: 37.8044, lon: -122.2712, status: 'online', type: 'aircraft' },
      { id: 3, name: 'Ground Station 1', lat: 37.6213, lon: -122.3790, status: 'online', type: 'ground' }
    ];
    
    this.renderDevices();
    this.addLog(`Initialized ${this.devices.length} devices`, "info");
  }
  
  renderDevices() {
    const container = document.getElementById('device-list');
    if (!container) return;
    
    container.innerHTML = '';
    this.devices.forEach(device => {
      const item = document.createElement('div');
      item.className = 'device-item';
      item.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
          <i class="fas fa-${device.type === 'aircraft' ? 'plane' : 'broadcast-tower'}"></i>
          <span>${device.name}</span>
        </div>
        <div class="device-status ${device.status}"></div>
      `;
      item.onclick = () => this.focusDevice(device);
      container.appendChild(item);
    });
  }
  
  focusDevice(device) {
    if (this.map) {
      this.map.setView([device.lat, device.lon], 12);
      this.addLog(`Focused on ${device.name}`, "info");
    }
  }
  
  /**
   * Load Sample Data
   */
  loadSampleData() {
    // Simulate initial GPS data
    this.historicalData = [];
    for (let i = 0; i < 20; i++) {
      this.historicalData.push({
        time: new Date(Date.now() - (20 - i) * 60000),
        signal: Math.floor(Math.random() * 30) + 60,
        satellites: Math.floor(Math.random() * 4) + 8,
        accuracy: Math.random() * 5 + 2
      });
    }
    
    // Update signal chart
    if (this.charts.signal) {
      this.charts.signal.data.labels = this.historicalData.map(d => 
        d.time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      );
      this.charts.signal.data.datasets[0].data = this.historicalData.map(d => d.signal);
      this.charts.signal.update();
    }
    
    this.addLog("Sample data loaded", "info");
  }
  
  /**
   * Update Charts with Real-time Data
   */
  updateCharts(signalStrength) {
    if (!this.charts.signal) return;
    
    const now = new Date();
    const timeLabel = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    // Add new data point
    this.charts.signal.data.labels.push(timeLabel);
    this.charts.signal.data.datasets[0].data.push(signalStrength);
    
    // Keep only last 20 points
    if (this.charts.signal.data.labels.length > 20) {
      this.charts.signal.data.labels.shift();
      this.charts.signal.data.datasets[0].data.shift();
    }
    
    this.charts.signal.update('none');
  }
  
  /**
   * Geofence Management
   */
  addGeofence(name, lat, lon, radius) {
    const geofence = {
      id: Date.now(),
      name,
      lat,
      lon,
      radius,
      active: true
    };
    
    this.geofences.push(geofence);
    this.renderGeofences();
    this.addLog(`Geofence "${name}" created`, "info");
    this.showNotification(`Geofence "${name}" added`, "success");
    
    // Draw on map if available
    if (this.map) {
      L.circle([lat, lon], {
        radius: radius * 1000,
        color: '#6c5ce7',
        fillColor: '#6c5ce7',
        fillOpacity: 0.2
      }).addTo(this.map);
    }
  }
  
  renderGeofences() {
    const container = document.getElementById('geofence-list');
    if (!container) return;
    
    if (this.geofences.length === 0) {
      container.innerHTML = '<div class="empty-state"><i class="fas fa-map-marked-alt"></i><p>No geofences defined</p></div>';
      return;
    }
    
    container.innerHTML = '';
    this.geofences.forEach(fence => {
      const item = document.createElement('div');
      item.className = 'geofence-item';
      item.innerHTML = `
        <div>
          <i class="fas fa-draw-polygon"></i>
          <span>${fence.name}</span>
          <small style="color: var(--text-secondary); margin-left: 10px;">${fence.radius}km</small>
        </div>
        <button class="btn btn-sm btn-danger" onclick="app.removeGeofence(${fence.id})">
          <i class="fas fa-trash"></i>
        </button>
      `;
      container.appendChild(item);
    });
  }
  
  removeGeofence(id) {
    this.geofences = this.geofences.filter(f => f.id !== id);
    this.renderGeofences();
    this.addLog("Geofence removed", "info");
  }
  
  /**
   * GPS Position Tracking
   */
  startGPSTracking() {
    if (!navigator.geolocation) {
      this.showNotification("Geolocation not supported", "danger");
      return;
    }
    
    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        this.updatePosition(latitude, longitude, accuracy);
      },
      (error) => {
        this.addLog(`GPS Error: ${error.message}`, "danger");
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
    
    this.addLog("Real-time GPS tracking started", "info");
  }
  
  stopGPSTracking() {
    if (this.watchId) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
      this.addLog("GPS tracking stopped", "info");
    }
  }
  
  updatePosition(lat, lon, accuracy) {
    if (this.map && this.marker) {
      this.marker.setLatLng([lat, lon]);
      this.map.setView([lat, lon], this.map.getZoom());
    }
    
    // Check geofence violations
    this.checkGeofences(lat, lon);
    
    this.addLog(`Position updated: ${lat.toFixed(4)}, ${lon.toFixed(4)} (±${accuracy.toFixed(1)}m)`, "info");
  }
  
  checkGeofences(lat, lon) {
    this.geofences.forEach(fence => {
      if (!fence.active) return;
      
      const distance = this.calculateDistance(lat, lon, fence.lat, fence.lon);
      
      if (distance > fence.radius) {
        this.addLog(`⚠️ Geofence violation: Outside "${fence.name}"`, "warning");
        this.showNotification(`Geofence violation: ${fence.name}`, "warning");
      }
    });
  }
  
  /**
   * Location Search
   */
  async searchLocation() {
    const searchInput = document.getElementById('locationSearch');
    const searchStatus = document.getElementById('searchStatus');
    const query = searchInput?.value.trim();
    
    if (!query) {
      this.showNotification("Please enter a location to search", "warning");
      return;
    }
    
    searchStatus.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
    searchStatus.style.color = 'var(--secondary-color)';
    
    try {
      // Use Nominatim API (OpenStreetMap's geocoding service)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`,
        {
          headers: {
            'User-Agent': 'GPSWise-Aero/2.0'
          }
        }
      );
      
      if (!response.ok) {
        throw new Error('Search service unavailable');
      }
      
      const results = await response.json();
      
      if (results.length === 0) {
        searchStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i> No results found. Try a different search term.';
        searchStatus.style.color = 'var(--warning-color)';
        this.showNotification("No locations found", "warning");
        return;
      }
      
      // Show results dropdown if multiple results
      if (results.length > 1) {
        this.showSearchResults(results);
      } else {
        // Single result, go directly
        this.selectSearchResult(results[0]);
      }
      
    } catch (error) {
      console.error('Search error:', error);
      searchStatus.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Search failed. Please try again.';
      searchStatus.style.color = 'var(--danger-color)';
      this.showNotification("Search failed. Check your connection.", "danger");
      this.addLog(`Location search error: ${error.message}`, "danger");
    }
  }
  
  showSearchResults(results) {
    const dropdown = document.getElementById('searchResults');
    if (!dropdown) return;
    
    dropdown.innerHTML = '';
    dropdown.style.display = 'block';
    
    results.forEach((result, index) => {
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.innerHTML = `
        <div style="display: flex; align-items: start; gap: 10px;">
          <i class="fas fa-map-marker-alt" style="color: var(--secondary-color); margin-top: 4px;"></i>
          <div style="flex: 1;">
            <div style="font-weight: 600; color: var(--text-primary);">${result.display_name.split(',')[0]}</div>
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 2px;">${result.display_name}</div>
          </div>
        </div>
      `;
      item.onclick = () => {
        this.selectSearchResult(result);
        dropdown.style.display = 'none';
      };
      dropdown.appendChild(item);
    });
    
    // Close dropdown when clicking outside
    setTimeout(() => {
      document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && e.target.id !== 'locationSearch') {
          dropdown.style.display = 'none';
        }
      }, { once: true });
    }, 100);
  }
  
  selectSearchResult(result) {
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);
    const name = result.display_name.split(',')[0];
    const fullAddress = result.display_name;
    
    // Extract country from address
    const addressParts = fullAddress.split(',');
    const country = addressParts[addressParts.length - 1].trim();
    this.currentCountry = country;
    
    // Update map
    if (this.map) {
      this.map.setView([lat, lon], 12);
      
      // Add a temporary marker
      if (this.searchMarker) {
        this.map.removeLayer(this.searchMarker);
      }
      
      this.searchMarker = L.marker([lat, lon], {
        icon: L.divIcon({
          className: 'custom-search-marker',
          html: '<i class="fas fa-map-pin" style="color: #ff6b6b; font-size: 32px;"></i>',
          iconSize: [32, 32],
          iconAnchor: [16, 32]
        })
      }).addTo(this.map);
      
      // Check if this location is in a known interference hotspot
      const hotspotInfo = this.checkInterferenceHotspot(country);
      
      let popupContent = `
        <div style="color: var(--text-primary); min-width: 200px;">
          <strong>${name}</strong><br>
          <small>${lat.toFixed(6)}, ${lon.toFixed(6)}</small><br>
          <small style="color: var(--text-secondary);">${country}</small>
      `;
      
      if (hotspotInfo) {
        popupContent += `
          <hr style="border-color: rgba(255,255,255,0.2); margin: 8px 0;">
          <div style="background: rgba(255,107,107,0.2); padding: 8px; border-radius: 6px; margin-top: 8px;">
            <strong style="color: #ff6b6b;">⚠️ GPS Interference Zone</strong><br>
            <small>Spoofing Risk: ${hotspotInfo.spoofing}%</small><br>
            <small>Jamming Risk: ${hotspotInfo.jamming}%</small><br>
            <small style="color: var(--text-secondary);">High-risk regions: ${hotspotInfo.regions.join(', ')}</small>
          </div>
          <button onclick="app.setMonitoringZone('${country}', ${lat}, ${lon})" 
                  style="width: 100%; margin-top: 8px; padding: 6px; background: var(--secondary-color); 
                         border: none; border-radius: 6px; color: white; cursor: pointer; font-weight: 600;">
            🎯 Monitor This Zone
          </button>
        `;
      } else {
        popupContent += `
          <hr style="border-color: rgba(255,255,255,0.2); margin: 8px 0;">
          <div style="background: rgba(72,219,251,0.2); padding: 8px; border-radius: 6px; margin-top: 8px;">
            <strong style="color: #48dbfb;">✓ Low Risk Zone</strong><br>
            <small>Minimal GPS interference expected</small>
          </div>
          <button onclick="app.setMonitoringZone('${country}', ${lat}, ${lon})" 
                  style="width: 100%; margin-top: 8px; padding: 6px; background: var(--secondary-color); 
                         border: none; border-radius: 6px; color: white; cursor: pointer; font-weight: 600;">
            🎯 Monitor This Zone
          </button>
        `;
      }
      
      popupContent += `</div>`;
      
      this.searchMarker.bindPopup(popupContent, { maxWidth: 300 }).openPopup();
    }
    
    // Update status
    const searchStatus = document.getElementById('searchStatus');
    if (searchStatus) {
      const hotspotInfo = this.checkInterferenceHotspot(country);
      if (hotspotInfo) {
        searchStatus.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Found: ${name} - <strong style="color: var(--danger-color);">High GPS Interference Zone</strong>`;
        searchStatus.style.color = 'var(--danger-color)';
      } else {
        searchStatus.innerHTML = `<i class="fas fa-check-circle"></i> Found: ${name} - Low risk area`;
        searchStatus.style.color = 'var(--success-color)';
      }
    }
    
    // Log and notify
    this.addLog(`Location found: ${fullAddress} (${lat.toFixed(4)}, ${lon.toFixed(4)})`, "info");
    
    const hotspotInfo = this.checkInterferenceHotspot(country);
    if (hotspotInfo) {
      this.showNotification(`⚠️ ${name} - GPS Interference Hotspot Detected!`, "warning");
      this.addLog(`WARNING: ${country} is a known GPS interference zone (Spoofing: ${hotspotInfo.spoofing}%, Jamming: ${hotspotInfo.jamming}%)`, "warning");
    } else {
      this.showNotification(`📍 ${name}`, "success");
    }
    
    // Store current search location
    this.currentSearchLocation = { lat, lon, name: fullAddress, country };
  }
  
  checkInterferenceHotspot(country) {
    // Check if country is in interference database
    for (const [hotspotCountry, data] of Object.entries(this.interferenceHotspots)) {
      if (country.toLowerCase().includes(hotspotCountry.toLowerCase()) || 
          hotspotCountry.toLowerCase().includes(country.toLowerCase())) {
        return data;
      }
    }
    return null;
  }
  
  setMonitoringZone(country, lat, lon) {
    const hotspotInfo = this.checkInterferenceHotspot(country);
    
    const zone = {
      id: Date.now(),
      country,
      lat,
      lon,
      spoofingRisk: hotspotInfo ? hotspotInfo.spoofing : 20,
      jammingRisk: hotspotInfo ? hotspotInfo.jamming : 15,
      regions: hotspotInfo ? hotspotInfo.regions : [],
      active: true,
      createdAt: new Date()
    };
    
    this.monitoringZones.push(zone);
    this.activeZone = zone;
    
    // Update threat meters to reflect zone risk
    this.updateThreatMeter('spoofing', zone.spoofingRisk);
    this.updateThreatMeter('jamming', zone.jammingRisk);
    
    // Update monitoring zone display
    this.renderMonitoringZones();
    
    // Add visual indicator on map
    if (this.map) {
      const circle = L.circle([lat, lon], {
        radius: 50000, // 50km radius
        color: hotspotInfo ? '#ff6b6b' : '#48dbfb',
        fillColor: hotspotInfo ? '#ff6b6b' : '#48dbfb',
        fillOpacity: 0.15,
        weight: 2,
        dashArray: '10, 10'
      }).addTo(this.map);
      
      zone.mapCircle = circle;
    }
    
    this.addLog(`Monitoring zone set: ${country} (Risk - Spoofing: ${zone.spoofingRisk}%, Jamming: ${zone.jammingRisk}%)`, "info");
    this.showNotification(`🎯 Now monitoring: ${country}`, "success");
    
    // If monitoring is active, adjust detection based on zone
    if (this.monitoring) {
      this.addLog(`Detection adjusted for ${country} threat profile`, "info");
    }
  }
  
  renderMonitoringZones() {
    const container = document.getElementById('monitoring-zones-list');
    if (!container) return;
    
    if (this.monitoringZones.length === 0) {
      container.innerHTML = '<div class="empty-state"><i class="fas fa-globe"></i><p>No monitoring zones set</p></div>';
      return;
    }
    
    container.innerHTML = '';
    this.monitoringZones.forEach(zone => {
      const item = document.createElement('div');
      item.className = 'monitoring-zone-item';
      if (this.activeZone && this.activeZone.id === zone.id) {
        item.classList.add('active');
      }
      
      const riskLevel = Math.max(zone.spoofingRisk, zone.jammingRisk);
      const riskColor = riskLevel > 70 ? '#ff6b6b' : riskLevel > 40 ? '#feca57' : '#48dbfb';
      
      item.innerHTML = `
        <div style="flex: 1;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
            <i class="fas fa-map-marker-alt" style="color: ${riskColor};"></i>
            <strong style="color: var(--text-primary);">${zone.country}</strong>
            ${this.activeZone && this.activeZone.id === zone.id ? '<span style="background: var(--secondary-color); padding: 2px 8px; border-radius: 10px; font-size: 0.75rem; margin-left: 8px;">ACTIVE</span>' : ''}
          </div>
          <div style="font-size: 0.85rem; color: var(--text-secondary); margin-left: 24px;">
            Spoofing: ${zone.spoofingRisk}% | Jamming: ${zone.jammingRisk}%
          </div>
          ${zone.regions.length > 0 ? `<div style="font-size: 0.75rem; color: var(--text-secondary); margin-left: 24px; margin-top: 2px;">Regions: ${zone.regions.slice(0, 2).join(', ')}</div>` : ''}
        </div>
        <div style="display: flex; gap: 8px;">
          <button class="btn btn-sm" onclick="app.activateZone(${zone.id})" style="padding: 4px 10px; font-size: 0.8rem;">
            <i class="fas fa-crosshairs"></i>
          </button>
          <button class="btn btn-sm btn-danger" onclick="app.removeMonitoringZone(${zone.id})" style="padding: 4px 10px; font-size: 0.8rem;">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      `;
      container.appendChild(item);
    });
  }
  
  activateZone(zoneId) {
    const zone = this.monitoringZones.find(z => z.id === zoneId);
    if (!zone) return;
    
    this.activeZone = zone;
    
    // Update threat meters
    this.updateThreatMeter('spoofing', zone.spoofingRisk);
    this.updateThreatMeter('jamming', zone.jammingRisk);
    
    // Center map on zone
    if (this.map) {
      this.map.setView([zone.lat, zone.lon], 10);
    }
    
    this.renderMonitoringZones();
    this.addLog(`Activated monitoring zone: ${zone.country}`, "info");
    this.showNotification(`🎯 Monitoring: ${zone.country}`, "info");
  }
  
  removeMonitoringZone(zoneId) {
    const zone = this.monitoringZones.find(z => z.id === zoneId);
    if (!zone) return;
    
    // Remove map circle
    if (zone.mapCircle && this.map) {
      this.map.removeLayer(zone.mapCircle);
    }
    
    // Remove from array
    this.monitoringZones = this.monitoringZones.filter(z => z.id !== zoneId);
    
    // Clear active zone if it was removed
    if (this.activeZone && this.activeZone.id === zoneId) {
      this.activeZone = null;
      this.updateThreatMeter('spoofing', 15);
      this.updateThreatMeter('jamming', 10);
    }
    
    this.renderMonitoringZones();
    this.addLog(`Removed monitoring zone: ${zone.country}`, "info");
    this.showNotification(`Removed zone: ${zone.country}`, "info");
  }
  
  clearSearch() {
    const searchInput = document.getElementById('locationSearch');
    const searchStatus = document.getElementById('searchStatus');
    const dropdown = document.getElementById('searchResults');
    
    if (searchInput) searchInput.value = '';
    if (searchStatus) searchStatus.innerHTML = '';
    if (dropdown) dropdown.style.display = 'none';
    
    // Remove search marker
    if (this.searchMarker && this.map) {
      this.map.removeLayer(this.searchMarker);
      this.searchMarker = null;
    }
    
    // Reset to default view
    if (this.map) {
      this.map.setView([37.7749, -122.4194], 10);
    }
    
    this.currentSearchLocation = null;
    this.addLog("Search cleared", "info");
  }
  
  /**
   * Export Data
   */
  exportLogs() {
    const data = JSON.stringify(this.logs, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gpswise-logs-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.showNotification("Logs exported successfully", "success");
  }
  
  exportStatistics() {
    const data = {
      statistics: this.statistics,
      uptime: Math.floor((Date.now() - this.startTime) / 1000),
      timestamp: new Date().toISOString(),
      profile: this.currentProfile
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gpswise-stats-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.showNotification("Statistics exported successfully", "success");
  }
  
  startMonitoring() {
    if (this.monitoring) return;
    this.monitoring = true;
    this.addLog("Started GPS monitoring", "info");
    this.showNotification("Monitoring started", "success");
    
    // Start monitoring loop
    this.interval = setInterval(() => {
      this.updateMonitoring();
    }, 2000);
  }
  
  stopMonitoring() {
    if (!this.monitoring) return;
    this.monitoring = false;
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    this.addLog("Stopped GPS monitoring", "info");
    this.showNotification("Monitoring stopped", "info");
  }
  
  resetSimulation() {
    this.stopMonitoring();
    this.statistics = {
      totalAnomalies: 0,
      spoofingCount: 0,
      jammingCount: 0,
      totalSignal: 0,
      signalCount: 0
    };
    this.updateStatistics();
    this.resetStatusIndicators();
    this.addLog("System reset", "info");
    this.showNotification("System reset successfully", "success");
  }
  
  updateMonitoring() {
    // Simulate GPS data updates
    const signalStrength = Math.floor(Math.random() * 30) + 60;
    this.statistics.totalSignal += signalStrength;
    this.statistics.signalCount++;
    this.updateStatistics();
    this.updateCharts(signalStrength);
    
    // Add GPS data to playback history
    if (typeof playbackSystem !== 'undefined') {
      playbackSystem.addDataPoint({
        type: 'gps_data',
        signalStrength: signalStrength,
        satellites: Math.floor(Math.random() * 4) + 8,
        accuracy: Math.random() * 5 + 2
      });
    }
    
    // Update SNR chart randomly
    if (this.charts.snr && Math.random() > 0.7) {
      this.charts.snr.data.datasets[0].data = this.charts.snr.data.datasets[0].data.map(() => 
        Math.floor(Math.random() * 15) + 35
      );
      this.charts.snr.update('none');
    }
    
    // Zone-based anomaly detection
    if (this.activeZone) {
      // Higher probability of detection in high-risk zones
      const spoofingThreshold = 100 - (this.activeZone.spoofingRisk / 10);
      const jammingThreshold = 100 - (this.activeZone.jammingRisk / 10);
      
      const randomValue = Math.random() * 100;
      
      if (randomValue > spoofingThreshold) {
        this.detectAnomaly('spoofing', this.activeZone.spoofingRisk);
      } else if (randomValue > jammingThreshold) {
        this.detectAnomaly('jamming', this.activeZone.jammingRisk);
      }
    } else {
      // Random anomaly detection (low probability) for non-zone monitoring
      if (Math.random() > 0.95) {
        const anomalyType = Math.random() > 0.5 ? 'spoofing' : 'jamming';
        this.detectAnomaly(anomalyType, null);
      }
    }
  }
  
  detectAnomaly(type, zoneRisk) {
    // Use zone risk if available, otherwise use random confidence
    const confidence = zoneRisk ? 
      Math.floor(Math.random() * 20) + Math.max(40, zoneRisk - 20) : 
      Math.floor(Math.random() * 30) + 40;
    
    const zoneName = this.activeZone ? ` in ${this.activeZone.country}` : '';
    
    if (type === 'spoofing') {
      this.updateStatusCard('spoofing-status', 'warning', 'SUSPICIOUS', confidence);
      this.addLog(`Potential spoofing detected${zoneName} (${confidence}% confidence)`, "warning");
      
      // Trigger alert system
      if (typeof alertSystem !== 'undefined') {
        alertSystem.processAlert({
          type: 'spoofing',
          confidence: confidence,
          location: this.activeZone ? this.activeZone.country : 'Unknown'
        });
      }
    } else {
      this.updateStatusCard('jamming-status', 'warning', 'SUSPICIOUS', confidence);
      this.addLog(`Potential jamming detected${zoneName} (${confidence}% confidence)`, "warning");
      
      // Trigger alert system
      if (typeof alertSystem !== 'undefined') {
        alertSystem.processAlert({
          type: 'jamming',
          confidence: confidence,
          location: this.activeZone ? this.activeZone.country : 'Unknown'
        });
      }
    }
    
    // Auto-clear after 3 seconds
    setTimeout(() => {
      if (this.monitoring) {
        this.updateStatusCard(`${type}-status`, 'safe', 'SECURE', 0);
      }
    }, 3000);
  }
  
  simulateAttack(type) {
    if (!this.monitoring) {
      this.showNotification("Please start monitoring first", "warning");
      return;
    }
    
    switch(type) {
      case 'spoofing':
        this.simulateSpoofing();
        break;
      case 'jamming':
        this.simulateJamming();
        break;
      case 'normal':
        this.simulateNormal();
        break;
    }
  }
  
  simulateSpoofing() {
    const confidence = Math.floor(Math.random() * 40) + 60; // 60-100%
    this.updateStatusCard('spoofing-status', 'danger', 'SPOOFING DETECTED', confidence);
    
    // Update threat meter
    this.updateThreatMeter('spoofing', confidence);
    
    this.statistics.spoofingCount++;
    this.statistics.totalAnomalies++;
    this.updateStatistics();
    
    this.addLog(`GPS Spoofing detected! Confidence: ${confidence}% | Profile: ${this.currentProfile}`, "danger");
    this.showNotification(`⚠️ GPS Spoofing Attack Detected (${confidence}% confidence)`, "danger");
    
    // Trigger alert system
    if (typeof alertSystem !== 'undefined') {
      alertSystem.processAlert({
        type: 'spoofing',
        confidence: confidence,
        location: this.activeZone ? this.activeZone.country : 'Simulation'
      });
    }
    
    // Add to playback history
    if (typeof playbackSystem !== 'undefined') {
      playbackSystem.addDataPoint({
        type: 'threat',
        threatType: 'spoofing',
        confidence: confidence,
        location: this.activeZone ? this.activeZone.country : 'Simulation'
      });
    }
    
    // Auto-reset after 5 seconds
    setTimeout(() => {
      if (this.monitoring) {
        this.updateStatusCard('spoofing-status', 'safe', 'SECURE', 0);
        this.updateThreatMeter('spoofing', 15);
      }
    }, 5000);
  }
  
  simulateJamming() {
    const confidence = Math.floor(Math.random() * 40) + 60; // 60-100%
    this.updateStatusCard('jamming-status', 'danger', 'JAMMING DETECTED', confidence);
    
    // Update threat meter
    this.updateThreatMeter('jamming', confidence);
    
    this.statistics.jammingCount++;
    this.statistics.totalAnomalies++;
    this.updateStatistics();
    
    this.addLog(`GPS Jamming detected! Confidence: ${confidence}% | Profile: ${this.currentProfile}`, "danger");
    this.showNotification(`⚠️ GPS Jamming Attack Detected (${confidence}% confidence)`, "danger");
    
    // Trigger alert system
    if (typeof alertSystem !== 'undefined') {
      alertSystem.processAlert({
        type: 'jamming',
        confidence: confidence,
        location: this.activeZone ? this.activeZone.country : 'Simulation'
      });
    }
    
    // Add to playback history
    if (typeof playbackSystem !== 'undefined') {
      playbackSystem.addDataPoint({
        type: 'threat',
        threatType: 'jamming',
        confidence: confidence,
        location: this.activeZone ? this.activeZone.country : 'Simulation'
      });
    }
    
    // Simulate signal degradation
    const signalQuality = document.querySelector('#signal-quality .meter-fill');
    if (signalQuality) {
      signalQuality.style.height = '20%';
      document.querySelector('#signal-quality .quality-text').textContent = 'Poor';
    }
    
    // Auto-reset after 5 seconds
    setTimeout(() => {
      if (this.monitoring) {
        this.updateStatusCard('jamming-status', 'safe', 'SECURE', 0);
        this.updateThreatMeter('jamming', 10);
        if (signalQuality) {
          signalQuality.style.height = '75%';
          document.querySelector('#signal-quality .quality-text').textContent = 'Good';
        }
      }
    }, 5000);
  }
  
  simulateNormal() {
    this.resetStatusIndicators();
    this.updateThreatMeter('spoofing', 15);
    this.updateThreatMeter('jamming', 10);
    this.addLog(`Normal operation restored | Profile: ${this.currentProfile}`, "info");
    this.showNotification("✓ GPS signals normal", "success");
  }
  
  updateThreatMeter(type, value) {
    const meter = document.getElementById(`${type}Meter`);
    const meterValue = document.getElementById(`${type}MeterValue`);
    
    if (meter) {
      meter.style.width = `${value}%`;
    }
    if (meterValue) {
      meterValue.textContent = `${value}%`;
    }
  }
  
  updateStatusCard(cardId, status, text, confidence) {
    const card = document.getElementById(cardId);
    if (!card) return;
    
    const indicator = card.querySelector('.status-indicator');
    const statusText = card.querySelector('.status-text');
    const confidenceBar = card.querySelector('.confidence-bar');
    const confidenceSpan = card.querySelector('.confidence-text span');
    
    if (indicator) {
      indicator.className = `status-indicator ${status}`;
    }
    if (statusText) {
      statusText.textContent = text;
    }
    if (confidenceBar) {
      confidenceBar.style.width = `${confidence}%`;
    }
    if (confidenceSpan) {
      confidenceSpan.textContent = `${confidence}%`;
    }
  }
  
  resetStatusIndicators() {
    this.updateStatusCard('spoofing-status', 'safe', 'SECURE', 0);
    this.updateStatusCard('jamming-status', 'safe', 'SECURE', 0);
    
    const signalQuality = document.querySelector('#signal-quality .meter-fill');
    if (signalQuality) {
      signalQuality.style.height = '75%';
      document.querySelector('#signal-quality .quality-text').textContent = 'Good';
    }
  }
}

// Global instance
let app;

// Initialize on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  app = new GPSWiseAero();
});

// Global functions for HTML onclick handlers
function toggleTheme() {
  app?.toggleTheme();
}

function startMonitoring() {
  app?.startMonitoring();
}

function stopMonitoring() {
  app?.stopMonitoring();
}

function resetSimulation() {
  app?.resetSimulation();
}

function simulateAttack(type) {
  app?.simulateAttack(type);
}

function searchLocation() {
  app?.searchLocation();
}

function clearSearch() {
  app?.clearSearch();
}
