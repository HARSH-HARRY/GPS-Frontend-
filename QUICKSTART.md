# GPSWise Aero - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Open the Application
1. Download all project files
2. Open `index.html` in your web browser
3. That's it! No installation or build process needed

### Step 2: Start Monitoring
1. Click the **"Start Monitoring"** button in the Mission Control panel
2. Watch the statistics dashboard come alive
3. See real-time signal strength charts update every 2 seconds

### Step 3: Test Attack Detection
1. Choose a profile badge (Civil Aviation is selected by default)
2. Click **"Simulate Spoofing"** to test GPS spoofing detection
3. Watch the status card turn red and confidence level rise
4. Check the system logs for detailed event information
5. Try **"Simulate Jamming"** to see signal degradation

### Step 4: Explore the Map
1. Scroll down to the GPS Position & Tracking section
2. Click **"Start GPS Tracking"** to use your device's GPS
3. Grant location permission when prompted
4. See your position on the interactive map

### Step 5: Add a Geofence
1. Find the Geofences card
2. Click **"Add Sample Geofence"** to create a safe zone
3. See the circular boundary appear on the map
4. Move outside the zone to trigger a violation alert

## 🎯 Common Tasks

### Search for Locations
1. Find the location search box in GPS Position & Tracking
2. Type any location: city, country, address, landmark, coordinates
3. Press Enter or click "Search"
4. Select from results if multiple matches
5. Map flies to location with a red pin marker
6. Click "Clear" to remove search and reset map

**Search Examples:**
- Cities: "Tokyo", "New York", "Paris"
- Countries: "Japan", "United States", "France"
- Landmarks: "Eiffel Tower", "Statue of Liberty"
- Addresses: "1600 Pennsylvania Avenue"
- Airports: "JFK Airport", "Heathrow Airport"

### Change Detection Sensitivity
- Use the slider in Mission Control
- Range: 1% (low) to 100% (high)
- Default: 50%

### Switch Profiles
Click any profile badge:
- 🛩️ **Civil Aviation**: Commercial aircraft
- 🚢 **Maritime**: Ships and vessels
- 🛡️ **Defense**: Military applications
- 🚁 **UAV**: Drones and unmanned vehicles

### View Statistics
Check the Statistics Overview section for:
- Total anomalies detected
- Spoofing and jamming counts
- System uptime
- Average signal strength
- Satellite count

### Search Logs
1. Find the search box in System Logs
2. Type keywords like "spoofing", "warning", or "GPS"
3. Logs filter in real-time

### Export Data
- **Export Logs**: Click the download button in System Logs
- **Export Stats**: Click "Export Stats" in GPS Position section
- Files download as JSON format with timestamps

### Toggle Theme
- Click the sun/moon icon in the header
- Or press **Ctrl/Cmd + T**
- Theme preference is saved automatically

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + M` | Start/Stop Monitoring |
| `Ctrl/Cmd + R` | Reset System |
| `Ctrl/Cmd + S` | Simulate Spoofing |
| `Ctrl/Cmd + J` | Simulate Jamming |
| `Ctrl/Cmd + E` | Export Logs |
| `Ctrl/Cmd + T` | Toggle Theme |
| `Ctrl/Cmd + F` | Focus Location Search |
| `Enter` | Submit Search |

## 🎨 Understanding the Interface

### Status Cards (Top Section)
- **Green**: Secure - No threats detected
- **Yellow**: Warning - Suspicious activity
- **Red**: Danger - Attack detected

### Confidence Levels
- **0-40%**: Low confidence, possible false positive
- **40-70%**: Medium confidence, investigate further
- **70-100%**: High confidence, likely real threat

### Signal Quality Meter
- **Good**: 75%+ signal strength
- **Fair**: 40-75% signal strength
- **Poor**: Below 40% signal strength

### Threat Level Meters
- **0-30%**: Low risk (green zone)
- **30-70%**: Medium risk (yellow zone)
- **70-100%**: High risk (red zone)

## 🔍 Troubleshooting

### GPS Tracking Not Working
- Ensure you're using HTTPS (required for Geolocation API)
- Grant location permission when prompted
- Check if your device has GPS capability
- Try using a local server instead of file:// protocol

### Charts Not Displaying
- Check browser console for errors
- Ensure internet connection (Chart.js loads from CDN)
- Try refreshing the page
- Verify browser supports Canvas API

### Map Not Loading
- Check internet connection (Leaflet loads from CDN)
- Verify OpenStreetMap tiles are accessible
- Try a different browser
- Check browser console for errors

### Theme Not Saving
- Check if browser allows localStorage
- Ensure cookies/storage not blocked
- Try clearing browser cache
- Check browser privacy settings

## 💡 Pro Tips

1. **Start monitoring before simulating attacks** - Simulations only work when monitoring is active

2. **Use keyboard shortcuts** - Much faster than clicking buttons

3. **Search any location** - Type cities, countries, landmarks, or addresses to explore the map

4. **Press Enter to search** - No need to click the search button

5. **Watch the charts** - Signal strength patterns reveal attack types

6. **Check logs regularly** - Detailed information about all events

7. **Export data frequently** - Save logs and stats for analysis

8. **Try different profiles** - Each has unique detection characteristics

9. **Adjust sensitivity** - Higher values detect more anomalies (but more false positives)

10. **Use geofences** - Great for monitoring restricted areas

11. **Focus on devices** - Click device names to center map

12. **Monitor uptime** - Track how long the system has been running

## 🎓 Learning Path

### Beginner
1. Start monitoring
2. Simulate attacks
3. Read system logs
4. Understand status indicators

### Intermediate
1. Adjust detection sensitivity
2. Switch between profiles
3. Add geofences
4. Export and analyze data

### Advanced
1. Use keyboard shortcuts
2. Track multiple devices
3. Analyze signal patterns
4. Integrate with real GPS hardware

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed information
- Check [FEATURES.md](FEATURES.md) for complete feature list
- Explore the code to understand implementation
- Customize CSS variables for your own theme
- Extend functionality with new features

## ⚠️ Important Reminders

- **Educational Use Only**: This tool is for learning and authorized testing
- **Legal Compliance**: GPS interference is illegal in most jurisdictions
- **Authorization Required**: Only use in controlled environments
- **No Real Attacks**: Simulations are for demonstration purposes only

## 🆘 Need Help?

- Check browser console for error messages
- Verify all files are in the same directory
- Ensure internet connection for external libraries
- Try a different modern browser
- Review the code comments for implementation details

---

**Ready to start?** Open `index.html` and click "Start Monitoring"!

**Version**: 2.0  
**Last Updated**: 2024
