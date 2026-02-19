# Location Search Guide

## 🔍 Overview

The GPSWise Aero location search feature allows you to find and navigate to any location worldwide using the OpenStreetMap Nominatim geocoding service.

## 🌍 What You Can Search

### Cities & Towns
- **Major Cities**: "Tokyo", "London", "New York", "Paris"
- **Small Towns**: "Sedona Arizona", "Banff Canada"
- **Neighborhoods**: "Brooklyn New York", "Shibuya Tokyo"

### Countries & Regions
- **Countries**: "Japan", "United States", "France", "Brazil"
- **States/Provinces**: "California", "Ontario Canada", "Bavaria Germany"
- **Regions**: "Tuscany Italy", "Provence France"

### Landmarks & Points of Interest
- **Famous Landmarks**: "Eiffel Tower", "Statue of Liberty", "Big Ben"
- **Natural Features**: "Mount Everest", "Grand Canyon", "Great Barrier Reef"
- **Historical Sites**: "Colosseum Rome", "Machu Picchu", "Taj Mahal"

### Transportation Hubs
- **Airports**: "JFK Airport", "Heathrow Airport", "Narita Airport"
- **Train Stations**: "Grand Central Station", "Tokyo Station"
- **Ports**: "Port of Los Angeles", "Port of Singapore"

### Addresses
- **Street Addresses**: "1600 Pennsylvania Avenue Washington DC"
- **Buildings**: "Empire State Building New York"
- **Venues**: "Madison Square Garden", "Sydney Opera House"

### Coordinates
- **Decimal Degrees**: "35.6762, 139.6503" (Tokyo)
- **DMS Format**: Not directly supported, convert to decimal first

## 🎯 How to Use

### Method 1: Type and Click
1. Click in the search box
2. Type your location
3. Click the "Search" button
4. Select from results if multiple matches

### Method 2: Type and Enter
1. Click in the search box (or press `Ctrl/Cmd + F`)
2. Type your location
3. Press `Enter` key
4. Select from results if multiple matches

### Method 3: Keyboard Shortcut
1. Press `Ctrl/Cmd + F` from anywhere
2. Search box automatically focuses
3. Type and press `Enter`

## 📋 Search Results

### Single Result
- Map automatically flies to location
- Red pin marker appears
- Popup shows location name and coordinates
- Success notification displays

### Multiple Results
- Dropdown menu appears with up to 5 results
- Each result shows:
  - Primary name (bold)
  - Full address (smaller text)
  - Map marker icon
- Click any result to select it
- Click outside dropdown to close

### No Results
- Warning message displays
- Suggestion to try different search term
- Search box remains active for retry

## 🎨 Visual Indicators

### Search Status Messages
- **Searching...**: Blue spinner icon, search in progress
- **Found: [Location]**: Green checkmark, successful search
- **No results found**: Yellow warning icon, try again
- **Search failed**: Red error icon, connection issue

### Map Markers
- **Red Pin**: Searched location (bounces 3 times)
- **Purple Plane**: Current GPS position
- **Device Icons**: Monitored aircraft/stations

### Popup Information
- Location name (bold)
- Latitude and longitude (6 decimal places)
- Dark theme with glass effect

## 💡 Search Tips

### Be Specific
- ❌ "Paris" (could be Paris, France or Paris, Texas)
- ✅ "Paris France" (specific country)

### Use Landmarks
- ✅ "Eiffel Tower" (famous landmark)
- ✅ "Golden Gate Bridge San Francisco"

### Include Context
- ❌ "Main Street" (too generic)
- ✅ "Main Street Springfield Massachusetts"

### Try Variations
- If "NYC" doesn't work, try "New York City"
- If "SF" doesn't work, try "San Francisco"

### Use Full Names
- ✅ "Los Angeles International Airport"
- ✅ "LAX Airport" (also works)

## 🔧 Advanced Features

### Clear Search
- Click "Clear" button to:
  - Remove search marker
  - Clear search box
  - Reset map to default view (San Francisco)
  - Clear status message

### Search History
- Current search location stored in `app.currentSearchLocation`
- Includes: latitude, longitude, full name
- Cleared when you clear search or refresh page

### Error Handling
- Network errors caught and displayed
- Graceful fallback if API unavailable
- Logs errors to system logs
- User-friendly error messages

## 🌐 API Information

### Nominatim API
- **Provider**: OpenStreetMap Foundation
- **Endpoint**: `https://nominatim.openstreetmap.org/search`
- **Format**: JSON
- **Limit**: 5 results per search
- **Rate Limit**: 1 request per second (built-in)
- **Free**: No API key required

### Data Returned
```json
{
  "lat": "35.6762",
  "lon": "139.6503",
  "display_name": "Tokyo, Japan",
  "type": "city",
  "importance": 0.9
}
```

## 🔐 Privacy & Security

### No Data Collection
- Searches sent directly to Nominatim
- No tracking or analytics
- No search history stored permanently
- No personal data transmitted

### HTTPS Only
- All API calls use HTTPS
- Secure connection required
- No man-in-the-middle attacks

### User Agent
- Identifies as "GPSWise-Aero/2.0"
- Required by Nominatim usage policy
- No personal information included

## 🐛 Troubleshooting

### Search Not Working
**Problem**: Click search, nothing happens
**Solutions**:
- Check internet connection
- Verify search box has text
- Check browser console for errors
- Try a different search term

### No Results Found
**Problem**: Valid location returns no results
**Solutions**:
- Try more specific search (add country/state)
- Use alternative names (NYC → New York City)
- Check spelling
- Try landmark instead of address

### Map Not Moving
**Problem**: Search succeeds but map doesn't move
**Solutions**:
- Check if map initialized (refresh page)
- Verify Leaflet library loaded
- Check browser console for errors
- Try clicking a device to test map

### Dropdown Won't Close
**Problem**: Results dropdown stays open
**Solutions**:
- Click outside the dropdown
- Click a result to select it
- Press Escape key
- Refresh page if stuck

### Slow Search
**Problem**: Search takes long time
**Solutions**:
- Check internet speed
- Nominatim may be busy (try again)
- Use more specific search (faster)
- Wait for timeout (10 seconds)

## 📊 Search Examples

### Example 1: Find a City
```
Search: "Tokyo"
Results: 5 matches
- Tokyo, Japan (capital city)
- Tokyo, Texas, USA (small town)
- Tokyo Bay, Japan (body of water)
- Tokyo Station, Japan (train station)
- Tokyo Tower, Japan (landmark)
Select: Tokyo, Japan
Result: Map flies to 35.6762°N, 139.6503°E
```

### Example 2: Find an Airport
```
Search: "JFK Airport"
Results: 1 match
- John F. Kennedy International Airport, Queens, New York
Result: Map flies to 40.6413°N, -73.7781°W
Marker: Red pin at airport location
```

### Example 3: Find a Landmark
```
Search: "Eiffel Tower"
Results: 1 match
- Tour Eiffel, Paris, France
Result: Map flies to 48.8584°N, 2.2945°E
Popup: "Tour Eiffel" with coordinates
```

### Example 4: Find an Address
```
Search: "1600 Pennsylvania Avenue Washington DC"
Results: 1 match
- The White House, Washington, D.C., USA
Result: Map flies to 38.8977°N, -77.0365°W
```

## 🎓 Use Cases

### Aviation
- Search departure/arrival airports
- Find alternate airports
- Locate navigation waypoints
- Check restricted airspace

### Maritime
- Find ports and harbors
- Locate shipping lanes
- Check coastal features
- Plan routes

### Defense
- Locate strategic points
- Find military bases
- Check border crossings
- Plan operations

### UAV/Drone
- Find launch sites
- Check no-fly zones
- Locate landing areas
- Plan flight paths

## 🚀 Future Enhancements

### Planned Features
- [ ] Search history dropdown
- [ ] Favorite locations
- [ ] Recent searches
- [ ] Coordinate input format
- [ ] Batch location import
- [ ] Custom search filters
- [ ] Offline search cache
- [ ] Voice search input

### API Alternatives
- Google Maps Geocoding API (requires key)
- Mapbox Geocoding API (requires key)
- HERE Geocoding API (requires key)
- Bing Maps API (requires key)

## 📞 Support

### Common Questions

**Q: Can I search by coordinates?**
A: Yes, enter "latitude, longitude" format (e.g., "35.6762, 139.6503")

**Q: How accurate is the search?**
A: Very accurate for major locations, may vary for small/remote areas

**Q: Is there a search limit?**
A: Nominatim limits to 1 request/second, no daily limit

**Q: Can I search offline?**
A: No, requires internet connection to Nominatim API

**Q: Why are some searches slow?**
A: Depends on Nominatim server load and your internet speed

**Q: Can I save favorite locations?**
A: Not yet, planned for future version

---

**Version**: 2.0  
**Last Updated**: 2024  
**API**: Nominatim (OpenStreetMap)  
**License**: Educational Use Only
