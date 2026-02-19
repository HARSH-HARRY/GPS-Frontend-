# GPSWise Aero - Professional Edition

A professional GPS security monitoring system with real-time spoofing and jamming detection capabilities.

## 🏗️ Project Structure

```
gpswise-aero/
├── index.html          # Main HTML structure
├── styles.css          # Core styles and layout
├── components.css      # Component-specific styles
├── app.js             # Main application logic
└── README.md          # Documentation
```

## 📁 File Organization

### `index.html`
- Semantic HTML5 structure
- Accessibility-compliant markup
- Modular component layout
- External resource loading

### `styles.css`
- CSS custom properties (variables)
- Base styles and resets
- Layout and grid systems
- Responsive design
- Theme management (light/dark mode)
- Animations and transitions

### `components.css`
- Status indicators
- Meters and gauges
- Notifications
- Badges and pills
- Logs and anomalies
- Statistics cards
- Device/geofence items

### `app.js`
- Object-oriented architecture
- Modular class structure
- Event handling
- State management
- Theme persistence
- Notification system
- Logging system

## 🎨 Design System

### Color Palette
- **Primary**: `#1a1a2e` (Deep Navy)
- **Secondary**: `#6c5ce7` (Purple)
- **Success**: `#48dbfb` (Cyan)
- **Warning**: `#feca57` (Amber)
- **Danger**: `#ff6b6b` (Red)

### Typography
- **Font Family**: Inter, Segoe UI, System UI
- **Monospace**: JetBrains Mono, Courier New

### Spacing Scale
- **XS**: 8px
- **SM**: 12px
- **MD**: 20px
- **LG**: 30px
- **XL**: 40px

### Border Radius
- **SM**: 10px
- **MD**: 15px
- **LG**: 25px
- **XL**: 30px
- **Pill**: 50px

## 🌓 Theme System

### Light Mode
- Vibrant gradient background
- High contrast glass panels
- Colorful accents

### Dark Mode
- Deep navy gradient
- Darker glass panels
- Subtle purple/cyan glows
- Enhanced readability

## 🔧 Features

### Core Functionality
- ✅ Real-time GPS monitoring with live tracking
- ✅ Spoofing detection with confidence levels
- ✅ Jamming detection with signal degradation
- ✅ Signal quality analysis and visualization
- ✅ Attack simulation (Spoofing, Jamming, Normal)
- ✅ Multiple profiles (Civil Aviation, Maritime, Defense, UAV)
- ✅ Automatic anomaly detection during monitoring
- ✅ GPS Interference Database (20 countries tracked)
- ✅ Monitoring Zones with region-specific threat levels
- ✅ Zone-based detection probability adjustment
- ✅ Real-time risk assessment for any location worldwide
- ✅ Real-time signal strength charts
- ✅ Satellite SNR (Signal-to-Noise Ratio) monitoring
- ✅ Interactive map with GPS position tracking
- ✅ Device management and monitoring
- ✅ Geofence creation and violation detection
- ✅ Threat level meters for spoofing and jamming

### UI/UX Features
- ✅ Glassmorphism design with blur effects
- ✅ Dark/Light mode toggle with persistence
- ✅ Fully responsive layout (Desktop, Tablet, Mobile)
- ✅ Toast notifications for all events
- ✅ Real-time logging with search functionality
- ✅ Statistics dashboard with 6 key metrics
- ✅ Smooth animations and transitions
- ✅ Color-coded status indicators
- ✅ Profile badges for different use cases

### Advanced Features
- ✅ Theme persistence (localStorage)
- ✅ Modular OOP architecture
- ✅ Event-driven design pattern
- ✅ Comprehensive error handling
- ✅ Accessibility support (ARIA labels, semantic HTML)
- ✅ Real-time Chart.js integration
- ✅ Leaflet.js map integration
- ✅ Export logs and statistics (JSON format)
- ✅ Geolocation API integration
- ✅ Configurable detection sensitivity
- ✅ Multiple data sources (Real-time, Simulation, File)
- ✅ Location search with geocoding (Nominatim API)
- ✅ Search any country, city, place, address, or landmark
- ✅ Keyboard shortcuts (7 hotkeys)

### Data Visualization
- ✅ Line chart for signal strength over time
- ✅ Bar chart for satellite SNR values
- ✅ Interactive map with custom markers
- ✅ Threat level progress meters
- ✅ Quality meters with gradient fills
- ✅ Real-time data updates every 2 seconds

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Internet connection (for external libraries: Font Awesome, Leaflet, Chart.js)
- HTTPS connection (required for Geolocation API)

### Installation
1. Clone or download the project files
2. Open `index.html` in a web browser
3. No build process required - pure HTML/CSS/JS!

### Quick Start Guide
1. **Start Monitoring**: Click "Start Monitoring" to begin GPS surveillance
2. **Select Profile**: Choose your use case (Civil Aviation, Maritime, Defense, UAV)
3. **Simulate Attacks**: Test spoofing or jamming detection
4. **View Analytics**: Monitor real-time charts and statistics
5. **Track Position**: Enable GPS tracking to see your location on the map
6. **Add Geofences**: Create safe zones and get violation alerts
7. **Export Data**: Download logs and statistics for analysis

### Development
```bash
# Serve locally with Python
python -m http.server 8000

# Or with Node.js
npx serve

# Or with PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📱 Responsive Design

- **Desktop**: Full feature set, multi-column layout
- **Tablet**: Adaptive grid, touch-friendly controls
- **Mobile**: Single column, optimized for small screens

## 🎯 Best Practices

### Code Organization
- Separation of concerns (HTML/CSS/JS)
- Modular component structure
- Reusable utility classes
- Consistent naming conventions

### Performance
- Minimal external dependencies
- Optimized animations
- Efficient DOM manipulation
- Lazy loading where applicable

### Accessibility
- Semantic HTML elements
- ARIA labels
- Keyboard navigation support
- High contrast ratios
- Focus indicators

### Maintainability
- Clear code comments
- Consistent formatting
- CSS custom properties
- Modular JavaScript classes

## 🔐 Security Considerations

⚠️ **Important**: This tool is for authorized security testing and educational purposes only.

- GPS spoofing/jamming are illegal in most jurisdictions
- Use only in controlled environments
- Comply with all applicable laws and regulations
- Obtain proper authorization before testing

## 📊 Usage Examples

### Basic Monitoring
```javascript
// Start monitoring
app.startMonitoring();

// Simulate a spoofing attack
app.simulateAttack('spoofing');

// Stop monitoring
app.stopMonitoring();
```

### Advanced Features
```javascript
// Add a geofence (name, lat, lon, radius in km)
app.addGeofence('Airport Zone', 37.7749, -122.4194, 10);

// Start real-time GPS tracking
app.startGPSTracking();

// Export logs
app.exportLogs();

// Export statistics
app.exportStatistics();

// Change detection sensitivity
document.getElementById('sensitivity').value = 75;
```

### Attack Simulation Profiles
- **Civil Aviation**: Commercial aircraft GPS security
- **Maritime**: Ship and vessel navigation protection
- **Defense**: Military-grade GPS monitoring
- **UAV**: Drone and unmanned vehicle tracking

## 📊 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:
1. Maintain the existing code style
2. Update documentation as needed
3. Test across multiple browsers
4. Ensure accessibility compliance

## 📄 License

This project is for educational and authorized security testing purposes only.

## 👥 Credits

- **Design**: Glassmorphism UI pattern
- **Icons**: Font Awesome
- **Maps**: Leaflet.js
- **Charts**: Chart.js

## 📞 Support

For issues or questions, please refer to the documentation or contact the development team.

---

**Version**: 2.0  
**Last Updated**: 2024  
**Status**: Production Ready
