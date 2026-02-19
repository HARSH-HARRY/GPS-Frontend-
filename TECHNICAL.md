# GPSWise Aero - Technical Documentation

## 🏗️ Architecture Overview

### Design Pattern
- **Object-Oriented Programming**: Single `GPSWiseAero` class encapsulates all functionality
- **Event-Driven Architecture**: DOM events trigger application methods
- **Singleton Pattern**: One global `app` instance manages entire application
- **Module Pattern**: Separate CSS files for concerns (styles.css, components.css)

### File Structure
```
gpswise-aero/
├── index.html          # HTML structure and layout
├── styles.css          # Core styles, layout, theme system
├── components.css      # Component-specific styles
├── app.js             # Application logic and state management
├── README.md          # Project documentation
├── FEATURES.md        # Complete feature list
├── QUICKSTART.md      # Quick start guide
└── TECHNICAL.md       # This file
```

## 📦 Dependencies

### External Libraries (CDN)
```html
<!-- Icons -->
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />

<!-- Maps -->
<link href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

<!-- Charts -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

### Browser APIs Used
- **Geolocation API**: Real-time GPS position tracking
- **LocalStorage API**: Theme preference persistence
- **Canvas API**: Chart rendering
- **DOM API**: Dynamic content manipulation
- **Event API**: User interaction handling

## 🔧 Core Components

### 1. GPSWiseAero Class

#### Properties
```javascript
{
  monitoring: boolean,           // Monitoring state
  interval: number,              // Update interval ID
  watchId: number,               // Geolocation watch ID
  charts: object,                // Chart.js instances
  anomalies: array,              // Detected anomalies
  logs: array,                   // System logs (max 50)
  historicalData: array,         // GPS data history
  devices: array,                // Monitored devices
  geofences: array,              // Defined geofences
  map: object,                   // Leaflet map instance
  marker: object,                // Current position marker
  deviceMarkers: object,         // Device marker map
  currentCountry: string,        // Current location
  statistics: object,            // Performance metrics
  currentProfile: string,        // Active profile
  startTime: number              // App start timestamp
}
```

#### Key Methods

**Initialization**
- `init()`: Initialize application components
- `initCharts()`: Create Chart.js instances
- `initMap()`: Initialize Leaflet map
- `initDevices()`: Load device list
- `loadSampleData()`: Generate sample GPS data
- `setupEventListeners()`: Bind event handlers

**Monitoring**
- `startMonitoring()`: Begin GPS surveillance
- `stopMonitoring()`: End GPS surveillance
- `updateMonitoring()`: Update loop (every 2s)
- `detectAnomaly()`: Automatic threat detection

**Attack Simulation**
- `simulateAttack(type)`: Trigger simulation
- `simulateSpoofing()`: Fake GPS signals
- `simulateJamming()`: Signal interference
- `simulateNormal()`: Restore baseline

**UI Updates**
- `updateStatusCard()`: Change status indicators
- `updateThreatMeter()`: Update risk meters
- `updateStatistics()`: Refresh stats display
- `updateCharts()`: Add chart data points
- `resetStatusIndicators()`: Clear all alerts

**Logging**
- `addLog(message, level)`: Add log entry
- `renderLogs()`: Display filtered logs
- `exportLogs()`: Download logs as JSON

**Theme**
- `loadTheme()`: Load saved theme
- `toggleTheme()`: Switch light/dark mode
- `updateThemeUI()`: Update theme icons

**Notifications**
- `showNotification(message, type)`: Display toast

**GPS Tracking**
- `startGPSTracking()`: Enable geolocation
- `stopGPSTracking()`: Disable geolocation
- `updatePosition()`: Update map marker
- `checkGeofences()`: Detect violations

**Geofences**
- `addGeofence()`: Create safe zone
- `removeGeofence()`: Delete zone
- `renderGeofences()`: Display list

**Devices**
- `renderDevices()`: Display device list
- `focusDevice()`: Center map on device

**Export**
- `exportLogs()`: Download logs
- `exportStatistics()`: Download stats

**Utilities**
- `updateElement()`: Update DOM text
- `formatTime()`: Format timestamps
- `calculateDistance()`: Haversine formula

## 🎨 CSS Architecture

### CSS Custom Properties (Variables)
```css
:root {
  /* Colors */
  --primary-color: #1a1a2e;
  --secondary-color: #6c5ce7;
  --danger-color: #ff6b6b;
  --warning-color: #feca57;
  --success-color: #48dbfb;
  
  /* Glass Effects */
  --glass-bg: rgba(255, 255, 255, 0.1);
  --glass-border: rgba(255, 255, 255, 0.2);
  
  /* Transitions */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
  --transition-slow: 0.5s ease;
  
  /* Spacing */
  --spacing-xs: 8px;
  --spacing-sm: 12px;
  --spacing-md: 20px;
  --spacing-lg: 30px;
  --spacing-xl: 40px;
  
  /* Border Radius */
  --radius-sm: 10px;
  --radius-md: 15px;
  --radius-lg: 25px;
  --radius-xl: 30px;
  --radius-pill: 50px;
}
```

### Glassmorphism Implementation
```css
.glass {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  box-shadow: 
    0 8px 32px 0 rgba(31, 38, 135, 0.37),
    inset 0 0 20px rgba(255, 255, 255, 0.05);
}
```

### Animation System
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes pulse-glow {
  0%, 100% { 
    filter: drop-shadow(0 4px 12px rgba(108, 92, 231, 0.6));
    transform: scale(1);
  }
  50% { 
    filter: drop-shadow(0 6px 20px rgba(108, 92, 231, 0.8));
    transform: scale(1.05);
  }
}
```

## 📊 Data Flow

### Monitoring Loop
```
startMonitoring()
  ↓
setInterval(2000ms)
  ↓
updateMonitoring()
  ↓
├─ Generate signal data
├─ Update statistics
├─ Update charts
├─ Check for anomalies (5% chance)
└─ Update UI
```

### Attack Simulation Flow
```
simulateAttack(type)
  ↓
├─ Check monitoring active
├─ Generate confidence (60-100%)
├─ Update status card
├─ Update threat meter
├─ Increment statistics
├─ Add log entry
├─ Show notification
└─ Auto-reset after 5s
```

### GPS Tracking Flow
```
startGPSTracking()
  ↓
navigator.geolocation.watchPosition()
  ↓
updatePosition(lat, lon, accuracy)
  ↓
├─ Update map marker
├─ Center map view
├─ Check geofences
└─ Log position
```

## 🔐 Security Considerations

### Client-Side Only
- No backend server required
- No data transmission to external servers
- All processing happens in browser
- No user data collection

### LocalStorage Usage
```javascript
// Only stores theme preference
localStorage.setItem('gpswise-theme', 'dark');
localStorage.getItem('gpswise-theme');
```

### Geolocation Permission
- Requires user consent
- HTTPS required for production
- Graceful fallback if denied
- High accuracy mode optional

### Input Validation
- Sensitivity slider: 1-100 range enforced
- Geofence radius: Positive numbers only
- Log search: XSS-safe (no innerHTML)
- Profile selection: Predefined values only

## 📈 Performance Optimization

### Chart Updates
```javascript
// Use 'none' animation mode for real-time updates
chart.update('none');

// Limit data points to 20
if (chart.data.labels.length > 20) {
  chart.data.labels.shift();
  chart.data.datasets[0].data.shift();
}
```

### Log Management
```javascript
// Keep only last 50 logs
if (this.logs.length > 50) {
  this.logs.shift();
}
```

### DOM Updates
```javascript
// Batch updates
const fragment = document.createDocumentFragment();
items.forEach(item => {
  fragment.appendChild(createItem(item));
});
container.appendChild(fragment);
```

### Event Debouncing
```javascript
// Search input uses oninput with app?.renderLogs()
// Rendering is fast enough without debouncing
```

## 🧪 Testing Recommendations

### Manual Testing Checklist
- [ ] Start/stop monitoring
- [ ] Simulate all attack types
- [ ] Toggle theme (light/dark)
- [ ] Test all keyboard shortcuts
- [ ] Add/remove geofences
- [ ] Enable GPS tracking
- [ ] Export logs and statistics
- [ ] Search logs
- [ ] Adjust sensitivity slider
- [ ] Switch profiles
- [ ] Test on mobile devices
- [ ] Test in different browsers

### Browser Testing
- Chrome/Edge (Chromium)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance Testing
- Monitor memory usage during long sessions
- Check chart rendering performance
- Test with multiple devices/geofences
- Verify no memory leaks

## 🔄 State Management

### Application State
```javascript
{
  monitoring: false,              // Is monitoring active?
  currentProfile: 'civil',        // Selected profile
  statistics: {
    totalAnomalies: 0,
    spoofingCount: 0,
    jammingCount: 0,
    totalSignal: 0,
    signalCount: 0
  },
  logs: [],                       // System logs
  devices: [],                    // Monitored devices
  geofences: []                   // Defined zones
}
```

### State Persistence
- Theme: LocalStorage
- Statistics: In-memory (reset on refresh)
- Logs: In-memory (reset on refresh)
- Devices: In-memory (reset on refresh)
- Geofences: In-memory (reset on refresh)

## 🎯 Extension Points

### Adding New Profiles
```javascript
// 1. Add badge to HTML
<span class="profile-badge" data-profile="custom">
  <i class="fas fa-icon"></i> Custom
</span>

// 2. Profile automatically works with existing code
// No JavaScript changes needed
```

### Adding New Attack Types
```javascript
// 1. Add simulation method
simulateCustomAttack() {
  const confidence = Math.floor(Math.random() * 40) + 60;
  this.updateStatusCard('custom-status', 'danger', 'CUSTOM ATTACK', confidence);
  this.addLog(`Custom attack detected! ${confidence}%`, "danger");
  this.showNotification(`Custom attack detected`, "danger");
}

// 2. Add button to HTML
<button onclick="app?.simulateAttack('custom')">
  Simulate Custom
</button>

// 3. Update simulateAttack() switch statement
case 'custom':
  this.simulateCustomAttack();
  break;
```

### Adding New Charts
```javascript
// 1. Add canvas to HTML
<canvas id="customChart"></canvas>

// 2. Initialize in initCharts()
this.charts.custom = new Chart(ctx, {
  type: 'line',
  data: { /* ... */ },
  options: { /* ... */ }
});

// 3. Update in updateMonitoring()
this.charts.custom.data.datasets[0].data.push(newValue);
this.charts.custom.update('none');
```

## 📱 Responsive Breakpoints

```css
/* Desktop: Default styles */

/* Tablet: 768px and below */
@media (max-width: 768px) {
  .header { flex-direction: column; }
  .dashboard { grid-template-columns: 1fr; }
}

/* Mobile: 480px and below */
@media (max-width: 480px) {
  .stats-grid { grid-template-columns: 1fr; }
}
```

## 🐛 Common Issues & Solutions

### Issue: Charts not rendering
**Solution**: Check Chart.js CDN loaded, verify canvas elements exist

### Issue: Map not displaying
**Solution**: Check Leaflet CDN loaded, verify #map element exists

### Issue: GPS not working
**Solution**: Use HTTPS, grant location permission, check device GPS

### Issue: Theme not saving
**Solution**: Check LocalStorage enabled, verify browser privacy settings

### Issue: Keyboard shortcuts not working
**Solution**: Check focus not in input field, verify event listeners attached

## 📚 Code Style Guide

### JavaScript
- Use ES6+ features (classes, arrow functions, const/let)
- Camel case for variables and methods
- Pascal case for classes
- Descriptive names (no single letters except loops)
- JSDoc comments for complex methods
- 2-space indentation

### CSS
- BEM-inspired naming (component-element--modifier)
- CSS custom properties for theming
- Mobile-first approach
- Logical property grouping
- 2-space indentation

### HTML
- Semantic elements (header, main, section, article)
- ARIA labels for accessibility
- Descriptive IDs and classes
- Proper nesting and indentation
- 2-space indentation

## 🚀 Deployment

### Static Hosting
Works on any static host:
- GitHub Pages
- Netlify
- Vercel
- AWS S3 + CloudFront
- Firebase Hosting

### HTTPS Requirement
- Required for Geolocation API
- Use Let's Encrypt for free SSL
- Most static hosts provide HTTPS by default

### No Build Process
- No compilation needed
- No bundling required
- No transpilation necessary
- Just upload files and serve

---

**Version**: 2.0  
**Architecture**: Client-side SPA  
**Framework**: Vanilla JavaScript  
**License**: Educational Use Only
