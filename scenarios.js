/**
 * Training Scenarios Manager
 */

class ScenarioManager {
  constructor() {
    this.scenarios = this.loadScenarios();
    this.activeScenario = null;
    this.scenarioTimer = null;
    this.init();
  }

  init() {
    this.initParticles();
    this.initScrollAnimations();
    this.renderScenarios();
    this.setupDurationSlider();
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

  loadScenarios() {
    return [
      {
        id: 1,
        name: 'Persian Gulf Transit',
        category: 'aviation',
        difficulty: 'expert',
        duration: 15,
        description: 'Navigate through high-risk GPS interference zone. Detect multiple spoofing attempts.',
        threats: ['spoofing', 'jamming'],
        location: 'Persian Gulf',
        score: 1000,
        completions: 234
      },
      {
        id: 2,
        name: 'Black Sea Navigation',
        category: 'maritime',
        difficulty: 'advanced',
        duration: 12,
        description: 'Maritime navigation through contested waters with active jamming.',
        threats: ['jamming'],
        location: 'Black Sea',
        score: 800,
        completions: 456
      },
      {
        id: 3,
        name: 'DMZ Border Patrol',
        category: 'defense',
        difficulty: 'expert',
        duration: 20,
        description: 'Military patrol near North Korean border with extreme interference.',
        threats: ['spoofing', 'jamming', 'meaconing'],
        location: 'Korean DMZ',
        score: 1200,
        completions: 89
      },
      {
        id: 4,
        name: 'Strait of Hormuz Passage',
        category: 'maritime',
        difficulty: 'expert',
        duration: 18,
        description: 'Navigate critical shipping lane under GPS denial conditions.',
        threats: ['spoofing', 'jamming'],
        location: 'Strait of Hormuz',
        score: 1100,
        completions: 167
      },
      {
        id: 5,
        name: 'Urban Drone Delivery',
        category: 'uav',
        difficulty: 'intermediate',
        duration: 8,
        description: 'Complete delivery mission in urban environment with signal interference.',
        threats: ['jamming'],
        location: 'Urban Area',
        score: 600,
        completions: 789
      },
      {
        id: 6,
        name: 'Airport Approach',
        category: 'aviation',
        difficulty: 'beginner',
        duration: 10,
        description: 'Practice detecting spoofing during airport approach procedures.',
        threats: ['spoofing'],
        location: 'International Airport',
        score: 400,
        completions: 1234
      },
      {
        id: 7,
        name: 'Reconnaissance Mission',
        category: 'defense',
        difficulty: 'advanced',
        duration: 25,
        description: 'Military reconnaissance in hostile territory with active countermeasures.',
        threats: ['spoofing', 'jamming', 'meaconing'],
        location: 'Hostile Territory',
        score: 1000,
        completions: 145
      },
      {
        id: 8,
        name: 'Coastal Patrol',
        category: 'maritime',
        difficulty: 'beginner',
        duration: 10,
        description: 'Basic coastal patrol with occasional interference.',
        threats: ['jamming'],
        location: 'Coastal Waters',
        score: 350,
        completions: 987
      },
      {
        id: 9,
        name: 'Agricultural Survey',
        category: 'uav',
        difficulty: 'beginner',
        duration: 12,
        description: 'Drone survey mission with minimal interference.',
        threats: ['jamming'],
        location: 'Rural Area',
        score: 400,
        completions: 654
      },
      {
        id: 10,
        name: 'Emergency Response',
        category: 'aviation',
        difficulty: 'advanced',
        duration: 15,
        description: 'Emergency medical flight through interference zone.',
        threats: ['spoofing', 'jamming'],
        location: 'Conflict Zone',
        score: 900,
        completions: 234
      }
    ];
  }

  renderScenarios() {
    const grid = document.getElementById('scenariosGrid');
    if (!grid) return;

    const difficultyColors = {
      beginner: '#48dbfb',
      intermediate: '#feca57',
      advanced: '#ff6b6b',
      expert: '#dc143c'
    };

    grid.innerHTML = this.scenarios.map(scenario => `
      <div class="scenario-card">
        <div class="scenario-header">
          <h4>${scenario.name}</h4>
          <span class="difficulty-badge ${scenario.difficulty}" style="background: ${difficultyColors[scenario.difficulty]};">
            ${scenario.difficulty}
          </span>
        </div>
        <div class="scenario-body">
          <p>${scenario.description}</p>
          <div class="scenario-meta-info">
            <span><i class="fas fa-map-marker-alt"></i> ${scenario.location}</span>
            <span><i class="fas fa-clock"></i> ${scenario.duration} min</span>
          </div>
          <div class="scenario-threats">
            ${scenario.threats.map(t => `<span class="threat-tag">${t}</span>`).join('')}
          </div>
        </div>
        <div class="scenario-footer">
          <div class="scenario-stats">
            <span><i class="fas fa-star"></i> ${scenario.score} pts</span>
            <span><i class="fas fa-users"></i> ${scenario.completions}</span>
          </div>
          <button class="btn btn-primary" onclick="scenarios.startScenario(${scenario.id})">
            <i class="fas fa-play"></i> Start
          </button>
        </div>
      </div>
    `).join('');
  }

  startScenario(id) {
    const scenario = this.scenarios.find(s => s.id === id);
    if (!scenario) return;

    this.activeScenario = {
      ...scenario,
      startTime: Date.now(),
      score: 0,
      detections: 0,
      totalThreats: 5
    };

    // Show active scenario section
    const activeSection = document.getElementById('activeScenario');
    if (activeSection) {
      activeSection.style.display = 'block';
      document.getElementById('scenarioTitle').textContent = scenario.name;
      document.getElementById('scenarioDescription').textContent = scenario.description;
    }

    // Start timer
    this.startTimer();

    // Redirect to dashboard for actual monitoring
    setTimeout(() => {
      if (confirm(`Start "${scenario.name}" scenario?\n\nYou will be redirected to the dashboard to begin monitoring.`)) {
        localStorage.setItem('active-scenario', JSON.stringify(this.activeScenario));
        window.location.href = 'index.html';
      }
    }, 500);
  }

  startTimer() {
    let seconds = 0;
    this.scenarioTimer = setInterval(() => {
      seconds++;
      const minutes = Math.floor(seconds / 60);
      const secs = seconds % 60;
      const timeDisplay = document.getElementById('scenarioTime');
      if (timeDisplay) {
        timeDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
    }, 1000);
  }

  stopScenario() {
    if (this.scenarioTimer) {
      clearInterval(this.scenarioTimer);
      this.scenarioTimer = null;
    }
    this.activeScenario = null;
    const activeSection = document.getElementById('activeScenario');
    if (activeSection) {
      activeSection.style.display = 'none';
    }
  }

  pauseScenario() {
    if (this.scenarioTimer) {
      clearInterval(this.scenarioTimer);
      this.scenarioTimer = null;
    }
  }

  filterCategory(category) {
    const filtered = this.scenarios.filter(s => s.category === category);
    this.renderFilteredScenarios(filtered);
  }

  filterDifficulty(difficulty) {
    if (difficulty === 'all') {
      this.renderScenarios();
      return;
    }
    const filtered = this.scenarios.filter(s => s.difficulty === difficulty);
    this.renderFilteredScenarios(filtered);
  }

  renderFilteredScenarios(scenarios) {
    const grid = document.getElementById('scenariosGrid');
    if (!grid) return;

    const difficultyColors = {
      beginner: '#48dbfb',
      intermediate: '#feca57',
      advanced: '#ff6b6b',
      expert: '#dc143c'
    };

    grid.innerHTML = scenarios.map(scenario => `
      <div class="scenario-card">
        <div class="scenario-header">
          <h4>${scenario.name}</h4>
          <span class="difficulty-badge ${scenario.difficulty}" style="background: ${difficultyColors[scenario.difficulty]};">
            ${scenario.difficulty}
          </span>
        </div>
        <div class="scenario-body">
          <p>${scenario.description}</p>
          <div class="scenario-meta-info">
            <span><i class="fas fa-map-marker-alt"></i> ${scenario.location}</span>
            <span><i class="fas fa-clock"></i> ${scenario.duration} min</span>
          </div>
          <div class="scenario-threats">
            ${scenario.threats.map(t => `<span class="threat-tag">${t}</span>`).join('')}
          </div>
        </div>
        <div class="scenario-footer">
          <div class="scenario-stats">
            <span><i class="fas fa-star"></i> ${scenario.score} pts</span>
            <span><i class="fas fa-users"></i> ${scenario.completions}</span>
          </div>
          <button class="btn btn-primary" onclick="scenarios.startScenario(${scenario.id})">
            <i class="fas fa-play"></i> Start
          </button>
        </div>
      </div>
    `).join('');
  }

  setupDurationSlider() {
    const slider = document.getElementById('customDuration');
    const display = document.getElementById('durationValue');
    if (slider && display) {
      slider.addEventListener('input', (e) => {
        display.textContent = e.target.value + ' min';
      });
    }
  }

  createCustomScenario() {
    const name = document.getElementById('customName').value;
    const location = document.getElementById('customLocation').value;
    const duration = document.getElementById('customDuration').value;

    if (!name) {
      alert('Please enter a scenario name');
      return;
    }

    const customScenario = {
      id: Date.now(),
      name,
      category: 'custom',
      difficulty: 'advanced',
      duration: parseInt(duration),
      description: 'Custom training scenario',
      threats: ['spoofing', 'jamming'],
      location,
      score: 500,
      completions: 0
    };

    this.scenarios.push(customScenario);
    this.renderScenarios();
    this.resetBuilder();
    alert(`Scenario "${name}" created successfully!`);
  }

  resetBuilder() {
    document.getElementById('customName').value = '';
    document.getElementById('customLocation').selectedIndex = 0;
    document.getElementById('customDuration').value = 15;
    document.getElementById('durationValue').textContent = '15 min';
  }
}

// Initialize
let scenarios;
document.addEventListener('DOMContentLoaded', () => {
  scenarios = new ScenarioManager();
});
