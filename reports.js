/**
 * Reports Manager
 */

class ReportsManager {
  constructor() {
    this.reports = this.loadReports();
    this.init();
  }

  init() {
    this.initParticles();
    this.initScrollAnimations();
    this.renderReportsList();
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

  loadReports() {
    const stored = localStorage.getItem('gpswise-reports');
    if (stored) {
      return JSON.parse(stored);
    }
    
    // Generate sample reports
    return [
      {
        id: 1,
        title: 'Weekly Performance Report',
        type: 'Performance Analysis',
        date: new Date(Date.now() - 86400000).toISOString(),
        format: 'PDF',
        size: '2.4 MB'
      },
      {
        id: 2,
        title: 'Incident Report - Iran Spoofing',
        type: 'Incident Report',
        date: new Date(Date.now() - 172800000).toISOString(),
        format: 'PDF',
        size: '1.8 MB'
      },
      {
        id: 3,
        title: 'Monthly Compliance Audit',
        type: 'Compliance Audit',
        date: new Date(Date.now() - 604800000).toISOString(),
        format: 'Excel',
        size: '3.2 MB'
      }
    ];
  }

  renderReportsList() {
    const list = document.getElementById('reportsList');
    if (!list) return;

    if (this.reports.length === 0) {
      list.innerHTML = '<div class="empty-state"><i class="fas fa-file-alt"></i><p>No reports generated yet</p></div>';
      return;
    }

    list.innerHTML = this.reports.map(report => `
      <div class="report-item">
        <div class="report-icon">
          <i class="fas fa-file-${report.format.toLowerCase() === 'pdf' ? 'pdf' : 'alt'}"></i>
        </div>
        <div class="report-info">
          <strong>${report.title}</strong>
          <p>${report.type} • ${new Date(report.date).toLocaleDateString()} • ${report.size}</p>
        </div>
        <div class="report-actions">
          <button class="btn btn-sm btn-outline" onclick="reports.downloadReport(${report.id})">
            <i class="fas fa-download"></i>
          </button>
          <button class="btn btn-sm btn-outline" onclick="reports.viewReport(${report.id})">
            <i class="fas fa-eye"></i>
          </button>
          <button class="btn btn-sm btn-danger" onclick="reports.deleteReport(${report.id})">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    `).join('');
  }

  generateReport(type) {
    const reportTypes = {
      incident: 'Incident Report',
      performance: 'Performance Analysis',
      compliance: 'Compliance Audit'
    };

    const report = {
      id: Date.now(),
      title: `${reportTypes[type]} - ${new Date().toLocaleDateString()}`,
      type: reportTypes[type],
      date: new Date().toISOString(),
      format: 'PDF',
      size: (Math.random() * 3 + 1).toFixed(1) + ' MB'
    };

    this.reports.unshift(report);
    this.saveReports();
    this.renderReportsList();
    
    alert(`Generating ${reportTypes[type]}...\n\nReport will be ready in a few moments.`);
  }

  exportData(format) {
    const data = {
      logs: JSON.parse(localStorage.getItem('gpswise-logs') || '[]'),
      analytics: JSON.parse(localStorage.getItem('gpswise-analytics') || '{}'),
      settings: JSON.parse(localStorage.getItem('gpswise-settings') || '{}')
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gpswise-export-${Date.now()}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
    
    alert(`Exporting data as ${format.toUpperCase()}...`);
  }

  buildCustomReport() {
    const title = document.getElementById('reportTitle').value;
    const type = document.getElementById('reportType').value;
    const format = document.getElementById('reportFormat').value;

    if (!title) {
      alert('Please enter a report title');
      return;
    }

    const report = {
      id: Date.now(),
      title,
      type,
      date: new Date().toISOString(),
      format: format.split(' ')[0],
      size: (Math.random() * 3 + 1).toFixed(1) + ' MB'
    };

    this.reports.unshift(report);
    this.saveReports();
    this.renderReportsList();
    
    alert(`Generating custom report: "${title}"\n\nReport will be ready shortly.`);
  }

  previewReport() {
    alert('Report preview will open in a new window...');
  }

  saveTemplate() {
    alert('Report template saved successfully!');
  }

  useTemplate(type) {
    const templates = {
      incident: 'Incident Report Template',
      performance: 'Performance Report Template',
      threat: 'Threat Intelligence Template',
      compliance: 'Compliance Audit Template'
    };

    document.getElementById('reportTitle').value = templates[type];
    document.getElementById('reportType').value = templates[type].replace(' Template', '');
    
    alert(`Template "${templates[type]}" loaded!`);
  }

  addSchedule() {
    alert('Schedule report dialog will open...');
  }

  downloadReport(id) {
    const report = this.reports.find(r => r.id === id);
    if (report) {
      alert(`Downloading: ${report.title}`);
    }
  }

  viewReport(id) {
    const report = this.reports.find(r => r.id === id);
    if (report) {
      alert(`Opening: ${report.title}`);
    }
  }

  deleteReport(id) {
    if (confirm('Delete this report?')) {
      this.reports = this.reports.filter(r => r.id !== id);
      this.saveReports();
      this.renderReportsList();
    }
  }

  exportLogs(format) {
    alert(`Exporting logs as ${format.toUpperCase()}...`);
  }

  exportDetections(format) {
    alert(`Exporting detections as ${format.toUpperCase()}...`);
  }

  exportStats(format) {
    alert(`Exporting statistics as ${format.toUpperCase()}...`);
  }

  exportComplete() {
    const data = {
      logs: JSON.parse(localStorage.getItem('gpswise-logs') || '[]'),
      analytics: JSON.parse(localStorage.getItem('gpswise-analytics') || '{}'),
      settings: JSON.parse(localStorage.getItem('gpswise-settings') || '{}'),
      reports: this.reports,
      timestamp: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gpswise-complete-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    alert('Complete system backup downloaded!');
  }

  saveReports() {
    localStorage.setItem('gpswise-reports', JSON.stringify(this.reports));
  }
}

// Initialize
let reports;
document.addEventListener('DOMContentLoaded', () => {
  reports = new ReportsManager();
});
