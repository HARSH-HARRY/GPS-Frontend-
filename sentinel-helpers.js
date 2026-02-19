/**
 * Sentinel UI - JavaScript Helpers
 * Version: 1.0.0
 * Utility functions for Sentinel UI components
 */

const SentinelUI = {
  /**
   * Show a toast notification
   * @param {string} message - The message to display
   * @param {string} type - Type: 'success', 'warning', 'danger', 'info'
   * @param {number} duration - Duration in milliseconds (default: 5000)
   */
  showToast(message, type = 'success', duration = 5000) {
    const icons = {
      success: 'fa-check-circle',
      warning: 'fa-exclamation-triangle',
      danger: 'fa-exclamation-circle',
      info: 'fa-info-circle'
    };

    const toast = document.createElement('div');
    toast.className = `sentinel-toast sentinel-alert-${type}`;
    toast.style.animation = 'sentinel-slide-in-right 0.3s ease-out';
    toast.innerHTML = `
      <i class="fas ${icons[type]}" style="font-size: 1.5rem;"></i>
      <div style="flex: 1;">
        <strong>${message}</strong>
      </div>
      <button onclick="this.parentElement.remove()" style="background: none; border: none; color: inherit; cursor: pointer; padding: 4px;">
        <i class="fas fa-times"></i>
      </button>
      <div class="sentinel-toast-progress"></div>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(400px)';
      setTimeout(() => toast.remove(), 300);
    }, duration);

    return toast;
  },

  /**
   * Animate a progress bar
   * @param {HTMLElement} element - The progress bar element
   * @param {number} targetPercent - Target percentage (0-100)
   * @param {number} duration - Animation duration in milliseconds
   */
  animateProgress(element, targetPercent, duration = 1000) {
    if (!element) return;

    const start = parseFloat(element.style.width) || 0;
    const increment = (targetPercent - start) / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if ((increment > 0 && current >= targetPercent) || 
          (increment < 0 && current <= targetPercent)) {
        element.style.width = targetPercent + '%';
        clearInterval(timer);
      } else {
        element.style.width = current + '%';
      }
    }, 16);
  },

  /**
   * Animate a number counter
   * @param {HTMLElement} element - The element containing the number
   * @param {number} target - Target number
   * @param {number} duration - Animation duration in milliseconds
   */
  animateCounter(element, target, duration = 1000) {
    if (!element) return;

    const start = parseInt(element.textContent) || 0;
    const increment = (target - start) / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if ((increment > 0 && current >= target) || 
          (increment < 0 && current <= target)) {
        element.textContent = Math.round(target);
        clearInterval(timer);
      } else {
        element.textContent = Math.round(current);
      }
    }, 16);
  },

  /**
   * Create a loading spinner overlay
   * @param {string} message - Optional loading message
   * @returns {HTMLElement} The overlay element
   */
  showLoading(message = 'Loading...') {
    const overlay = document.createElement('div');
    overlay.id = 'sentinel-loading-overlay';
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(10, 14, 39, 0.9);
      backdrop-filter: blur(8px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      animation: sentinel-fade-in 0.3s ease-out;
    `;
    overlay.innerHTML = `
      <div class="sentinel-spinner" style="margin-bottom: 20px;"></div>
      <div style="color: var(--sentinel-text-primary); font-size: 1.1rem;">${message}</div>
    `;

    document.body.appendChild(overlay);
    return overlay;
  },

  /**
   * Hide the loading overlay
   */
  hideLoading() {
    const overlay = document.getElementById('sentinel-loading-overlay');
    if (overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => overlay.remove(), 300);
    }
  },

  /**
   * Show a confirmation dialog
   * @param {string} title - Dialog title
   * @param {string} message - Dialog message
   * @param {Function} onConfirm - Callback when confirmed
   * @param {Function} onCancel - Callback when cancelled
   */
  showConfirm(title, message, onConfirm, onCancel) {
    const backdrop = document.createElement('div');
    backdrop.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      animation: sentinel-fade-in 0.2s ease-out;
    `;

    const dialog = document.createElement('div');
    dialog.className = 'sentinel-card';
    dialog.style.cssText = `
      max-width: 500px;
      width: 90%;
      animation: sentinel-slide-up 0.3s ease-out;
    `;
    dialog.innerHTML = `
      <div class="sentinel-card-header">
        <i class="fas fa-question-circle" style="color: var(--sentinel-warning);"></i>
        <span>${title}</span>
      </div>
      <div class="sentinel-card-body" style="margin: 20px 0;">
        ${message}
      </div>
      <div style="display: flex; gap: 12px; justify-content: flex-end;">
        <button class="sentinel-btn sentinel-btn-ghost" id="sentinel-cancel">
          Cancel
        </button>
        <button class="sentinel-btn sentinel-btn-primary" id="sentinel-confirm">
          Confirm
        </button>
      </div>
    `;

    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);

    const remove = () => {
      backdrop.style.opacity = '0';
      setTimeout(() => backdrop.remove(), 300);
    };

    dialog.querySelector('#sentinel-confirm').onclick = () => {
      remove();
      if (onConfirm) onConfirm();
    };

    dialog.querySelector('#sentinel-cancel').onclick = () => {
      remove();
      if (onCancel) onCancel();
    };

    backdrop.onclick = (e) => {
      if (e.target === backdrop) {
        remove();
        if (onCancel) onCancel();
      }
    };
  },

  /**
   * Add ripple effect to an element
   * @param {HTMLElement} element - The element to add ripple to
   */
  addRipple(element) {
    element.classList.add('sentinel-btn-ripple');
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
  },

  /**
   * Create a skeleton loader
   * @param {number} lines - Number of skeleton lines
   * @returns {string} HTML string for skeleton
   */
  createSkeleton(lines = 3) {
    let html = '';
    for (let i = 0; i < lines; i++) {
      const width = i === lines - 1 ? '60%' : (80 + Math.random() * 20) + '%';
      html += `<div class="sentinel-skeleton sentinel-skeleton-text" style="width: ${width};"></div>`;
    }
    return html;
  },

  /**
   * Update circular progress
   * @param {HTMLElement} element - The circular progress element
   * @param {number} percent - Percentage (0-100)
   */
  updateCircularProgress(element, percent) {
    if (!element) return;
    element.style.setProperty('--progress', percent);
    const valueElement = element.querySelector('.sentinel-progress-circular-value');
    if (valueElement) {
      this.animateCounter(valueElement, percent);
    }
  },

  /**
   * Create a badge element
   * @param {string} text - Badge text
   * @param {string} type - Badge type: 'primary', 'success', 'warning', 'danger'
   * @returns {HTMLElement} Badge element
   */
  createBadge(text, type = 'primary') {
    const badge = document.createElement('span');
    badge.className = `sentinel-badge sentinel-badge-${type}`;
    badge.textContent = text;
    return badge;
  },

  /**
   * Create a status indicator
   * @param {string} text - Status text
   * @param {string} type - Status type: 'safe', 'warning', 'danger', 'info'
   * @param {boolean} withDot - Include status dot
   * @returns {HTMLElement} Status element
   */
  createStatus(text, type = 'safe', withDot = true) {
    const status = document.createElement('span');
    status.className = `sentinel-status sentinel-status-${type}`;
    
    if (withDot) {
      const dot = document.createElement('span');
      dot.className = `sentinel-status-dot sentinel-status-dot-${type}`;
      status.appendChild(dot);
    }
    
    const textNode = document.createTextNode(text);
    status.appendChild(textNode);
    
    return status;
  },

  /**
   * Initialize all toggle switches on the page
   */
  initToggles() {
    document.querySelectorAll('.sentinel-toggle').forEach(toggle => {
      if (!toggle.hasAttribute('data-sentinel-initialized')) {
        toggle.setAttribute('data-sentinel-initialized', 'true');
        toggle.addEventListener('click', function() {
          this.classList.toggle('active');
          const event = new CustomEvent('sentinel-toggle', {
            detail: { active: this.classList.contains('active') }
          });
          this.dispatchEvent(event);
        });
      }
    });
  },

  /**
   * Add hover lift effect to elements
   * @param {string} selector - CSS selector for elements
   */
  addHoverLift(selector) {
    document.querySelectorAll(selector).forEach(element => {
      element.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
      element.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px)';
        this.style.boxShadow = 'var(--sentinel-shadow-lg)';
      });
      element.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'var(--sentinel-shadow-md)';
      });
    });
  },

  /**
   * Initialize Sentinel UI on page load
   */
  init() {
    // Initialize toggles
    this.initToggles();
    
    // Add ripple to buttons
    document.querySelectorAll('.sentinel-btn-ripple').forEach(btn => {
      if (!btn.hasAttribute('data-ripple-initialized')) {
        btn.setAttribute('data-ripple-initialized', 'true');
      }
    });

    // Add hover effects to cards
    this.addHoverLift('.sentinel-card');

    console.log('🛡️ Sentinel UI initialized');
  }
};

// Auto-initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => SentinelUI.init());
} else {
  SentinelUI.init();
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SentinelUI;
}
