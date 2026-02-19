/**
 * Threat Intelligence Dashboard
 */

class ThreatIntelligence {
  constructor() {
    this.map = null;
    this.threatMarkers = [];
    this.feedInterval = null;
    this.init();
  }

  init() {
    this.initParticles();
    this.initScrollAnimations();
    this.initMap();
    this.startThreatFeed();
    this.updateGlobalThreatLevel();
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

  initMap() {
    const mapContainer = document.getElementById('threatMap');
    if (!mapContainer) return;

    this.map = L.map('threatMap').setView([30, 20], 2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map);

    // Add threat markers
    this.addThreatMarkers();
  }

  addThreatMarkers() {
    const threats = [
      { lat: 35.6892, lon: 51.3890, country: 'Iran', level: 'critical', spoofing: 90, jamming: 85 },
      { lat: 55.7558, lon: 37.6173, country: 'Russia', level: 'high', spoofing: 85, jamming: 75 },
      { lat: 39.9042, lon: 116.4074, country: 'China', level: 'high', spoofing: 80, jamming: 70 },
      { lat: 39.0392, lon: 125.7625, country: 'North Korea', level: 'critical', spoofing: 95, jamming: 90 },
      { lat: 33.5138, lon: 36.2765, country: 'Syria', level: 'high', spoofing: 75, jamming: 80 },
      { lat: 50.4501, lon: 30.5234, country: 'Ukraine', level: 'high', spoofing: 70, jamming: 75 },
      { lat: 32.7157, lon: -117.1611, country: 'Libya', level: 'medium', spoofing: 65, jamming: 70 }
    ];

    threats.forEach(threat => {
      const color = this.getThreatColor(threat.level);
      const marker = L.circleMarker([threat.lat, threat.lon], {
        radius: 12,
        fillColor: color,
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.7
      }).addTo(this.map);

      marker.bindPopup(`
        <div style="color: #1a1a2e; min-width: 200px;">
          <strong style="font-size: 1.1rem;">${threat.country}</strong><br>
          <div style="margin: 8px 0; padding: 8px; background: rgba(255,107,107,0.1); border-radius: 6px;">
            <strong style="color: ${color};">Threat Level: ${threat.level.toUpperCase()}</strong><br>
            <small>Spoofing: ${threat.spoofing}%</small><br>
            <small>Jamming: ${threat.jamming}%</small>
          </div>
          <small style="color: #666;">Last updated: ${new Date().toLocaleTimeString()}</small>
        </div>
      `);

      // Pulse animation
      marker.on('mouseover', function() {
        this.setRadius(15);
      });
      marker.on('mouseout', function() {
        this.setRadius(12);
      });

      this.threatMarkers.push(marker);
    });
  }

  getThreatColor(level) {
    const colors = {
      critical: '#dc143c',
      high: '#ff6b6b',
      medium: '#feca57',
      low: '#48dbfb'
    };
    return colors[level] || '#48dbfb';
  }

  startThreatFeed() {
    const feed = document.getElementById('threatFeed');
    if (!feed) return;

    const threats = [
      { type: 'spoofing', country: 'Iran', severity: 'critical', time: '2 min ago' },
      { type: 'jamming', country: 'Russia', severity: 'high', time: '5 min ago' },
      { type: 'spoofing', country: 'China', severity: 'high', time: '12 min ago' },
      { type: 'jamming', country: 'North Korea', severity: 'critical', time: '18 min ago' },
      { type: 'spoofing', country: 'Syria', severity: 'medium', time: '25 min ago' },
      { type: 'meaconing', country: 'Ukraine', severity: 'high', time: '32 min ago' },
      { type: 'jamming', country: 'Libya', severity: 'medium', time: '45 min ago' },
      { type: 'replay', country: 'Yemen', severity: 'medium', time: '1 hour ago' }
    ];

    feed.innerHTML = threats.map(threat => {
      const severityColors = {
        critical: '#dc143c',
        high: '#ff6b6b',
        medium: '#feca57',
        low: '#48dbfb'
      };

      const typeIcons = {
        spoofing: 'fa-user-secret',
        jamming: 'fa-signal-slash',
        meaconing: 'fa-broadcast-tower',
        replay: 'fa-redo'
      };

      return `
        <div class="feed-item">
          <div class="feed-icon" style="background: ${severityColors[threat.severity]}20;">
            <i class="fas ${typeIcons[threat.type]}" style="color: ${severityColors[threat.severity]};"></i>
          </div>
          <div class="feed-content">
            <div class="feed-title">${threat.type.toUpperCase()} - ${threat.country}</div>
            <div class="feed-meta">
              <span class="severity-badge" style="background: ${severityColors[threat.severity]};">${threat.severity}</span>
              <span class="feed-time">${threat.time}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Auto-refresh feed every 30 seconds
    this.feedInterval = setInterval(() => {
      // In real app, fetch new data from API
      console.log('Refreshing threat feed...');
    }, 30000);
  }

  updateGlobalThreatLevel() {
    // Simulate threat level calculation
    const level = 65;
    const fill = document.getElementById('globalThreatLevel');
    if (fill) {
      fill.style.width = level + '%';
      
      if (level >= 80) {
        fill.style.background = 'linear-gradient(90deg, #dc143c, #ff6b6b)';
      } else if (level >= 60) {
        fill.style.background = 'linear-gradient(90deg, #ff6b6b, #feca57)';
      } else if (level >= 40) {
        fill.style.background = 'linear-gradient(90deg, #feca57, #48dbfb)';
      } else {
        fill.style.background = 'linear-gradient(90deg, #48dbfb, #6c5ce7)';
      }
    }
  }
}

// Initialize
let threatIntel;
document.addEventListener('DOMContentLoaded', () => {
  threatIntel = new ThreatIntelligence();
});
