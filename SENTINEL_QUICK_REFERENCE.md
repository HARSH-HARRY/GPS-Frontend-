# 🛡️ Sentinel UI - Quick Reference Card

## 🚀 Installation

```html
<link rel="stylesheet" href="sentinel-tokens.css">
<link rel="stylesheet" href="sentinel-components.css">
```

---

## 🎨 Common Components

### Buttons
```html
<!-- Primary -->
<button class="sentinel-btn sentinel-btn-primary sentinel-btn-ripple">
  <i class="fas fa-play"></i> Action
</button>

<!-- Ghost -->
<button class="sentinel-btn sentinel-btn-ghost">Cancel</button>

<!-- Danger -->
<button class="sentinel-btn sentinel-btn-danger">Delete</button>

<!-- Sizes -->
<button class="sentinel-btn sentinel-btn-primary sentinel-btn-sm">Small</button>
<button class="sentinel-btn sentinel-btn-primary sentinel-btn-lg">Large</button>
```

### Cards
```html
<!-- Standard -->
<div class="sentinel-card">
  <div class="sentinel-card-header">
    <i class="fas fa-shield"></i>
    <span>Title</span>
  </div>
  <div class="sentinel-card-body">Content</div>
</div>

<!-- Glass Effect -->
<div class="sentinel-card sentinel-card-glass">...</div>

<!-- Gradient Border -->
<div class="sentinel-card-gradient">
  <div class="sentinel-card-gradient-inner">...</div>
</div>
```

### Status Badges
```html
<span class="sentinel-status sentinel-status-safe">
  <span class="sentinel-status-dot sentinel-status-dot-safe"></span>
  Secure
</span>

<span class="sentinel-status sentinel-status-danger">
  <span class="sentinel-status-dot sentinel-status-dot-danger"></span>
  Alert
</span>
```

### Progress
```html
<!-- Linear -->
<div class="sentinel-progress">
  <div class="sentinel-progress-bar" style="width: 75%;"></div>
</div>

<!-- Circular -->
<div class="sentinel-progress-circular" style="--progress: 75">
  <div class="sentinel-progress-circular-value">75%</div>
</div>

<!-- Spinner -->
<div class="sentinel-spinner"></div>
```

### Alerts
```html
<div class="sentinel-alert sentinel-alert-success">
  <i class="fas fa-check-circle"></i>
  <div>
    <strong>Success!</strong>
    <p>Operation completed.</p>
  </div>
</div>
```

### Forms
```html
<!-- Input -->
<input type="text" class="sentinel-input" placeholder="Enter...">

<!-- Select -->
<select class="sentinel-select">
  <option>Option 1</option>
</select>

<!-- Toggle -->
<div class="sentinel-toggle active" onclick="this.classList.toggle('active')"></div>
```

---

## 🎨 Design Tokens

### Colors
```css
var(--sentinel-primary)      /* #6c5ce7 - Purple */
var(--sentinel-secondary)    /* #48dbfb - Cyan */
var(--sentinel-success)      /* #26de81 - Green */
var(--sentinel-warning)      /* #feca57 - Amber */
var(--sentinel-danger)       /* #ff6b6b - Red */
var(--sentinel-info)         /* #48dbfb - Blue */
```

### Spacing
```css
var(--sentinel-space-2)      /* 8px */
var(--sentinel-space-3)      /* 12px */
var(--sentinel-space-4)      /* 16px */
var(--sentinel-space-6)      /* 24px */
var(--sentinel-space-8)      /* 32px */
```

### Typography
```css
var(--sentinel-text-sm)      /* 14px */
var(--sentinel-text-base)    /* 16px */
var(--sentinel-text-lg)      /* 18px */
var(--sentinel-text-xl)      /* 20px */
var(--sentinel-text-2xl)     /* 24px */
```

### Shadows
```css
var(--sentinel-shadow-sm)
var(--sentinel-shadow-md)
var(--sentinel-shadow-lg)
var(--sentinel-shadow-glow)
```

### Border Radius
```css
var(--sentinel-radius-sm)    /* 6px */
var(--sentinel-radius-md)    /* 12px */
var(--sentinel-radius-lg)    /* 16px */
var(--sentinel-radius-full)  /* 9999px */
```

---

## 💡 JavaScript Helpers

### Toast Notification
```javascript
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `sentinel-toast sentinel-alert-${type}`;
  toast.innerHTML = `
    <i class="fas fa-check-circle"></i>
    <div>${message}</div>
    <div class="sentinel-toast-progress"></div>
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 5000);
}

// Usage
showToast('Success!', 'success');
showToast('Warning!', 'warning');
showToast('Error!', 'danger');
```

### Animate Progress
```javascript
function animateProgress(element, targetPercent) {
  let current = 0;
  const increment = targetPercent / 50;
  const timer = setInterval(() => {
    current += increment;
    if (current >= targetPercent) {
      element.style.width = targetPercent + '%';
      clearInterval(timer);
    } else {
      element.style.width = current + '%';
    }
  }, 20);
}

// Usage
const bar = document.querySelector('.sentinel-progress-bar');
animateProgress(bar, 75);
```

### Number Counter
```javascript
function animateCounter(element, target, duration = 1000) {
  const start = parseInt(element.textContent) || 0;
  const increment = (target - start) / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// Usage
animateCounter(document.getElementById('count'), 100);
```

---

## 🎯 Utility Classes

### Text Colors
```css
.sentinel-text-primary
.sentinel-text-secondary
.sentinel-text-success
.sentinel-text-warning
.sentinel-text-danger
```

### Backgrounds
```css
.sentinel-bg-primary
.sentinel-bg-secondary
.sentinel-bg-glass
```

### Gradients
```css
.sentinel-gradient-primary
.sentinel-gradient-cyber
.sentinel-gradient-alert
```

### Shadows
```css
.sentinel-shadow-sm
.sentinel-shadow-md
.sentinel-shadow-lg
.sentinel-shadow-glow
```

### Border Radius
```css
.sentinel-rounded-sm
.sentinel-rounded-md
.sentinel-rounded-lg
.sentinel-rounded-full
```

### Transitions
```css
.sentinel-transition
.sentinel-transition-fast
.sentinel-transition-slow
```

---

## 📱 Responsive Breakpoints

```css
@media (min-width: 640px)  { /* sm */ }
@media (min-width: 768px)  { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
```

---

## ✅ Quick Checklist

- [ ] Added sentinel-tokens.css
- [ ] Added sentinel-components.css
- [ ] Tested in dark mode
- [ ] Tested responsive design
- [ ] Checked accessibility
- [ ] Optimized performance

---

## 🔗 Resources

- **Showcase:** `sentinel-showcase.html`
- **Brand Guide:** `SENTINEL_UI_BRAND_GUIDE.md`
- **Implementation:** `SENTINEL_UI_IMPLEMENTATION.md`
- **Complete Guide:** `SENTINEL_UI_COMPLETE.md`

---

## 🎨 Color Reference

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#6c5ce7` | Main actions, links |
| Secondary | `#48dbfb` | Secondary actions |
| Success | `#26de81` | Success states |
| Warning | `#feca57` | Warning states |
| Danger | `#ff6b6b` | Error, critical |
| Info | `#48dbfb` | Information |

---

## 🚀 Common Patterns

### Status Card
```html
<div class="sentinel-card">
  <div class="sentinel-card-header">
    <i class="fas fa-shield-alt"></i>
    <span>Security Status</span>
  </div>
  <div class="sentinel-card-body">
    <span class="sentinel-status sentinel-status-safe">
      <span class="sentinel-status-dot sentinel-status-dot-safe"></span>
      All Systems Secure
    </span>
  </div>
</div>
```

### Action Panel
```html
<div class="sentinel-card">
  <div class="sentinel-card-header">
    <i class="fas fa-cog"></i>
    <span>Quick Actions</span>
  </div>
  <div class="sentinel-card-body" style="display: flex; gap: 12px;">
    <button class="sentinel-btn sentinel-btn-primary">
      <i class="fas fa-play"></i> Start
    </button>
    <button class="sentinel-btn sentinel-btn-danger">
      <i class="fas fa-stop"></i> Stop
    </button>
  </div>
</div>
```

### Progress Card
```html
<div class="sentinel-card">
  <div class="sentinel-card-header">
    <i class="fas fa-tasks"></i>
    <span>System Health</span>
  </div>
  <div class="sentinel-card-body">
    <div style="margin-bottom: 8px;">CPU Usage: 45%</div>
    <div class="sentinel-progress">
      <div class="sentinel-progress-bar" style="width: 45%;"></div>
    </div>
  </div>
</div>
```

---

**Print this page for quick reference! 📄**
