/**
 * Analytics Dashboard
 */

class AnalyticsDashboard {
  constructor() {
    this.timeRange = '7d';
    this.charts = {};
    this.data = this.loadHistoricalData();
    this.init();
  }

  init() {
    this.initParticles();
    this.initScrollAnimations();
    this.initCharts();
    this.updateMetrics();
    this.renderTopZones();
    this.renderRecentIncidents();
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

  loadHistoricalData() {
    // Load from localStorage or generate sample data
    const stored = localStorage.getItem('gpswise-analytics');
    if (stored) {
      return JSON.parse(stored);
    }
    
    // Generate sample historical data
    return this.generateSampleData();
  }

  generateSampleData() {
    const data = {
      detections: [],
      zones: {},
      incidents: []
    };

    const countries = ['Iran', 'Russia', 'China', 'Syria', 'North Korea', 'Ukraine', 'Libya'];
    const types = ['spoofing', 'jamming'];
    
    // Generate 100 sample detections over last 30 days
    for (let i = 0; i < 100; i++) {
      const daysAgo = Math.floor(Math.random() * 30);
      const date = new Date();
      date.setDate(date.getDate() - daysAgo);
      
      const country = countries[Math.floor(Math.random() * countries.length)];
      const type = types[Math.floor(Math.random() * types.length)];
      const confidence = Math.floor(Math.random() * 40) + 60;
      
      data.detections.push({
        timestamp: date.getTime(),
        country,
        type,
        confidence,
        resolved: Math.random() > 0.3
      });
      
      // Count by zone
      if (!data.zones[country]) {
        data.zones[country] = { spoofing: 0, jamming: 0, total: 0 };
      }
      data.zones[country][type]++;
      data.zones[country].total++;
    }

    // Generate incidents
    for (let i = 0; i < 10; i++) {
      const daysAgo = Math.floor(Math.random() * 7);
      const date = new Date();
      date.setDate(date.getDate() - daysAgo);
      
      data.incidents.push({
        id: Date.now() + i,
        timestamp: date.getTime(),
        type: types[Math.floor(Math.random() * types.length)],
        country: countries[Math.floor(Math.random() * countries.length)],
        severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
        status: ['investigating', 'confirmed', 'resolved'][Math.floor(Math.random() * 3)]
      });
    }

    return data;
  }

  initCharts() {
    // Timeline Chart
    const timelineCtx = document.getElementById('timelineChart');
    if (timelineCtx) {
      this.charts.timeline = new Chart(timelineCtx, {
        type: 'line',
        data: {
          labels: this.getTimeLabels(),
          datasets: [{
            label: 'Spoofing',
            data: this.getTimelineData('spoofing'),
            borderColor: '#ff6b6b',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
            tension: 0.4,
            fill: true
          }, {
            label: 'Jamming',
            data: this.getTimelineData('jamming'),
            borderColor: '#feca57',
            backgroundColor: 'rgba(254, 202, 87, 0.1)',
            tension: 0.4,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { labels: { color: '#fff' } }
          },
          scales: {
            y: {
              beginAtZero: true,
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

    // Distribution Chart (Pie)
    const distCtx = document.getElementById('distributionChart');
    if (distCtx) {
      const spoofingCount = this.data.detections.filter(d => d.type === 'spoofing').length;
      const jammingCount = this.data.detections.filter(d => d.type === 'jamming').length;
      
      this.charts.distribution = new Chart(distCtx, {
        type: 'doughnut',
        data: {
          labels: ['Spoofing', 'Jamming'],
          datasets: [{
            data: [spoofingCount, jammingCount],
            backgroundColor: ['#ff6b6b', '#feca57'],
            borderWidth: 2,
            borderColor: 'rgba(255, 255, 255, 0.2)'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#fff', padding: 15 }
            }
          }
        }
      });
    }

    // Geographic Chart (Bar)
    const geoCtx = document.getElementById('geoChart');
    if (geoCtx) {
      const topCountries = Object.entries(this.data.zones)
        .sort((a, b) => b[1].total - a[1].total)
        .slice(0, 5);
      
      this.charts.geo = new Chart(geoCtx, {
        type: 'bar',
        data: {
          labels: topCountries.map(c => c[0]),
          datasets: [{
            label: 'Detections',
            data: topCountries.map(c => c[1].total),
            backgroundColor: 'rgba(108, 92, 231, 0.6)',
            borderColor: 'rgba(108, 92, 231, 1)',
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

    // Confidence Chart
    const confCtx = document.getElementById('confidenceChart');
    if (confCtx) {
      const ranges = { '60-70': 0, '70-80': 0, '80-90': 0, '90-100': 0 };
      this.data.detections.forEach(d => {
        if (d.confidence >= 90) ranges['90-100']++;
        else if (d.confidence >= 80) ranges['80-90']++;
        else if (d.confidence >= 70) ranges['70-80']++;
        else ranges['60-70']++;
      });
      
      this.charts.confidence = new Chart(confCtx, {
        type: 'bar',
        data: {
          labels: Object.keys(ranges),
          datasets: [{
            label: 'Detections',
            data: Object.values(ranges),
            backgroundColor: [
              'rgba(254, 202, 87, 0.6)',
              'rgba(255, 107, 107, 0.6)',
              'rgba(255, 71, 87, 0.6)',
              'rgba(220, 20, 60, 0.6)'
            ],
            borderWidth: 2,
            borderColor: 'rgba(255, 255, 255, 0.2)'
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
  }

  getTimeLabels() {
    const labels = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    }
    return labels;
  }

  getTimelineData(type) {
    const data = new Array(7).fill(0);
    const now = new Date();
    
    this.data.detections.forEach(d => {
      if (d.type === type) {
        const detectionDate = new Date(d.timestamp);
        const daysAgo = Math.floor((now - detectionDate) / (1000 * 60 * 60 * 24));
        if (daysAgo < 7) {
          data[6 - daysAgo]++;
        }
      }
    });
    
    return data;
  }

  updateMetrics() {
    document.getElementById('totalDetections').textContent = this.data.detections.length;
    
    const avgConf = this.data.detections.reduce((sum, d) => sum + d.confidence, 0) / this.data.detections.length;
    document.getElementById('avgConfidence').textContent = Math.round(avgConf) + '%';
    
    const falsePos = this.data.detections.filter(d => !d.resolved).length;
    document.getElementById('falsePositives').textContent = falsePos;
    
    document.getElementById('mtbf').textContent = '48h';
    document.getElementById('detectionRate').textContent = '94%';
    document.getElementById('responseTime').textContent = '87ms';
  }

  renderTopZones() {
    const container = document.getElementById('topZones');
    if (!container) return;
    
    const topZones = Object.entries(this.data.zones)
      .sort((a, b) => b[1].total - a[1].total)
      .slice(0, 5);
    
    container.innerHTML = topZones.map(([country, data]) => `
      <div class="threat-zone-item">
        <div style="flex: 1;">
          <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 4px;">
            <i class="fas fa-map-marker-alt" style="color: #ff6b6b;"></i> ${country}
          </div>
          <div style="font-size: 0.85rem; color: var(--text-secondary);">
            Spoofing: ${data.spoofing} | Jamming: ${data.jamming}
          </div>
        </div>
        <div class="threat-count">${data.total}</div>
      </div>
    `).join('');
  }

  renderRecentIncidents() {
    const container = document.getElementById('recentIncidents');
    if (!container) return;
    
    const recent = this.data.incidents
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 5);
    
    container.innerHTML = recent.map(incident => {
      const severityColors = {
        low: '#48dbfb',
        medium: '#feca57',
        high: '#ff6b6b',
        critical: '#dc143c'
      };
      
      const statusIcons = {
        investigating: 'fa-search',
        confirmed: 'fa-exclamation-circle',
        resolved: 'fa-check-circle'
      };
      
      return `
        <div class="incident-item">
          <div style="flex: 1;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
              <i class="fas ${statusIcons[incident.status]}" style="color: ${severityColors[incident.severity]};"></i>
              <span style="font-weight: 600; color: var(--text-primary);">${incident.type.toUpperCase()}</span>
              <span class="severity-badge" style="background: ${severityColors[incident.severity]};">${incident.severity}</span>
            </div>
            <div style="font-size: 0.85rem; color: var(--text-secondary);">
              ${incident.country} • ${new Date(incident.timestamp).toLocaleString()}
            </div>
          </div>
          <span class="status-badge status-${incident.status}">${incident.status}</span>
        </div>
      `;
    }).join('');
  }

  setTimeRange(range) {
    this.timeRange = range;
    document.querySelectorAll('.btn-outline').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    // Reload data and update charts
    this.updateMetrics();
  }
}

// Initialize
let analytics;
document.addEventListener('DOMContentLoaded', () => {
  analytics = new AnalyticsDashboard();
});
