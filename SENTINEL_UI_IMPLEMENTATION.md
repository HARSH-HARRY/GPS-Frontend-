# 🛡️ Sentinel UI - Implementation Guide

## Quick Start

### 1. Add Sentinel UI to Your Project

Add these lines to the `<head>` of your HTML files:

```html
<!-- Sentinel UI Design System -->
<link rel="stylesheet" href="sentinel-tokens.css">
<link rel="stylesheet" href="sentinel-components.css">
```

### 2. Update Existing Styles

The Sentinel UI design system works alongside your existing styles. You can:

**Option A: Gradually migrate** (Recommended)
- Keep existing styles
- Add Sentinel classes to new components
- Migrate old components over time

**Option B: Full migration**
- Replace existing button classes with `.sentinel-btn-*`
- Replace card classes with `.sentinel-card`
- Update color variables to use Sentinel tokens

---

## Component Examples

### Buttons

```html
<!-- Primary Button -->
<button class="sentinel-btn sentinel-btn-primary sentinel-btn-ripple">
  <i class="fas fa-play"></i>
  Start Monitoring
</button>

<!-- Ghost Button -->
<button class="sentinel-btn sentinel-btn-ghost">
  <i class="fas fa-cog"></i>
  Settings
</button>

<!-- Danger Button -->
<button class="sentinel-btn sentinel-btn-danger">
  <i class="fas fa-exclamation-triangle"></i>
  Alert
</button>

<!-- Small Button -->
<button class="sentinel-btn sentinel-btn-primary sentinel-btn-sm">
  Save
</button>
```

### Cards

```html
<!-- Standard Card -->
<div class="sentinel-card">
  <div class="sentinel-card-header">
    <i class="fas fa-shield-alt"></i>
    <span>Security Status</span>
  </div>
  <div class="sentinel-card-body">
    All systems operational
  </div>
</div>

<!-- Glass Card -->
<div class="sentinel-card sentinel-card-glass">
  <h3>Glassmorphism Effect</h3>
  <p>Beautiful frosted glass appearance</p>
</div>

<!-- Gradient Border Card -->
<div class="sentinel-card-gradient">
  <div class="sentinel-card-gradient-inner">
    <h3>Premium Card</h3>
    <p>With gradient border</p>
  </div>
</div>
```

### Status Indicators

```html
<!-- Status Badges -->
<span class="sentinel-status sentinel-status-safe">
  <span class="sentinel-status-dot sentinel-status-dot-safe"></span>
  Secure
</span>

<span class="sentinel-status sentinel-status-danger">
  <span class="sentinel-status-dot sentinel-status-dot-danger"></span>
  Threat Detected
</span>

<span class="sentinel-status sentinel-status-warning">
  <span class="sentinel-status-dot sentinel-status-dot-warning"></span>
  Monitoring
</span>
```

### Progress Indicators

```html
<!-- Linear Progress -->
<div class="sentinel-progress">
  <div class="sentinel-progress-bar" style="width: 75%;"></div>
</div>

<!-- Circular Progress -->
<div class="sentinel-progress-circular" style="--progress: 75">
  <div class="sentinel-progress-circular-value">75%</div>
</div>
```

### Alerts

```html
<!-- Success Alert -->
<div class="sentinel-alert sentinel-alert-success">
  <i class="fas fa-check-circle"></i>
  <div>
    <strong>Success!</strong>
    <p>Operation completed successfully.</p>
  </div>
</div>

<!-- Danger Alert -->
<div class="sentinel-alert sentinel-alert-danger">
  <i class="fas fa-exclamation-triangle"></i>
  <div>
    <strong>Critical Alert!</strong>
    <p>GPS spoofing detected in your area.</p>
  </div>
</div>
```

### Form Elements

```html
<!-- Input -->
<input type="text" class="sentinel-input" placeholder="Enter location...">

<!-- Select -->
<select class="sentinel-select">
  <option>Option 1</option>
  <option>Option 2</option>
</select>

<!-- Toggle Switch -->
<div class="sentinel-toggle active" onclick="this.classList.toggle('active')"></div>
```

### Loading States

```html
<!-- Spinner -->
<div class="sentinel-spinner"></div>

<!-- Skeleton -->
<div class="sentinel-skeleton sentinel-skeleton-text"></div>
<div class="sentinel-skeleton sentinel-skeleton-text" style="width: 80%;"></div>
<div class="sentinel-skeleton sentinel-skeleton-circle"></div>
```

### Floating Action Button

```html
<button class="sentinel-fab">
  <i class="fas fa-plus"></i>
</button>
```

---

## Using Design Tokens

### Colors

```css
/* Use Sentinel color variables */
.my-element {
  color: var(--sentinel-primary);
  background: var(--sentinel-bg-secondary);
  border-color: var(--sentinel-border-color);
}

/* Use gradients */
.hero-section {
  background: var(--sentinel-gradient-cyber);
}
```

### Spacing

```css
/* Use consistent spacing */
.my-component {
  padding: var(--sentinel-space-4);
  margin-bottom: var(--sentinel-space-6);
  gap: var(--sentinel-space-3);
}
```

### Typography

```css
/* Use typography scale */
.heading {
  font-size: var(--sentinel-text-2xl);
  font-weight: var(--sentinel-weight-bold);
  font-family: var(--sentinel-font-primary);
}
```

### Shadows & Effects

```css
/* Add depth with shadows */
.elevated-card {
  box-shadow: var(--sentinel-shadow-lg);
}

/* Add glow effect */
.glowing-button {
  box-shadow: var(--sentinel-shadow-glow);
}
```

---

## Migration Guide

### Step 1: Add Sentinel CSS Files

```html
<head>
  <!-- Existing styles -->
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="components.css">
  
  <!-- Add Sentinel UI -->
  <link rel="stylesheet" href="sentinel-tokens.css">
  <link rel="stylesheet" href="sentinel-components.css">
</head>
```

### Step 2: Update Buttons (Example)

**Before:**
```html
<button class="btn btn-primary" onclick="startMonitoring()">
  <i class="fas fa-play"></i> Start Monitoring
</button>
```

**After:**
```html
<button class="sentinel-btn sentinel-btn-primary sentinel-btn-ripple" onclick="startMonitoring()">
  <i class="fas fa-play"></i> Start Monitoring
</button>
```

### Step 3: Update Cards (Example)

**Before:**
```html
<section class="card">
  <h3 class="card-header">
    <i class="fas fa-shield-alt"></i>
    Security Status
  </h3>
  <div>Content here</div>
</section>
```

**After:**
```html
<section class="sentinel-card">
  <div class="sentinel-card-header">
    <i class="fas fa-shield-alt"></i>
    <span>Security Status</span>
  </div>
  <div class="sentinel-card-body">Content here</div>
</section>
```

### Step 4: Update Status Indicators

**Before:**
```html
<div class="status-indicator safe">
  <span class="status-text">SECURE</span>
</div>
```

**After:**
```html
<span class="sentinel-status sentinel-status-safe">
  <span class="sentinel-status-dot sentinel-status-dot-safe"></span>
  Secure
</span>
```

---

## JavaScript Integration

### Show Toast Notification

```javascript
function showSentinelToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `sentinel-toast sentinel-alert-${type}`;
  toast.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
    <div>${message}</div>
    <div class="sentinel-toast-progress"></div>
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'sentinel-slide-out-right 0.3s ease-in';
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

// Usage
showSentinelToast('Monitoring started successfully', 'success');
```

### Animate Progress

```javascript
function animateProgress(element, targetPercent, duration = 1000) {
  const start = 0;
  const increment = targetPercent / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= targetPercent) {
      element.style.width = targetPercent + '%';
      clearInterval(timer);
    } else {
      element.style.width = current + '%';
    }
  }, 16);
}

// Usage
const progressBar = document.querySelector('.sentinel-progress-bar');
animateProgress(progressBar, 75);
```

### Toggle Switch Handler

```javascript
document.querySelectorAll('.sentinel-toggle').forEach(toggle => {
  toggle.addEventListener('click', function() {
    this.classList.toggle('active');
    const isActive = this.classList.contains('active');
    console.log('Toggle state:', isActive);
  });
});
```

---

## Customization

### Override Colors

```css
/* In your custom CSS file */
:root {
  --sentinel-primary: #your-color;
  --sentinel-secondary: #your-color;
  --sentinel-accent: #your-color;
}
```

### Create Custom Variants

```css
/* Custom button variant */
.sentinel-btn-custom {
  background: linear-gradient(135deg, #your-color1, #your-color2);
  color: white;
}

.sentinel-btn-custom:hover {
  transform: translateY(-2px);
  box-shadow: var(--sentinel-shadow-lg);
}
```

---

## Best Practices

### 1. Consistent Spacing
✅ Use spacing tokens: `var(--sentinel-space-4)`  
❌ Avoid arbitrary values: `padding: 17px`

### 2. Semantic Colors
✅ Use semantic colors: `var(--sentinel-success)`  
❌ Avoid hardcoded colors: `color: #26de81`

### 3. Transitions
✅ Use transition tokens: `var(--sentinel-transition-base)`  
❌ Avoid custom timings: `transition: all 0.237s`

### 4. Accessibility
✅ Include ARIA labels  
✅ Maintain color contrast  
✅ Support keyboard navigation  
✅ Test with screen readers

### 5. Performance
✅ Use CSS transforms for animations  
✅ Avoid animating expensive properties  
✅ Use `will-change` sparingly  
✅ Optimize for 60fps

---

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support
- IE11: ❌ Not supported (use polyfills)

---

## Resources

- **Brand Guide:** `SENTINEL_UI_BRAND_GUIDE.md`
- **Design Tokens:** `sentinel-tokens.css`
- **Components:** `sentinel-components.css`
- **Examples:** See implementation in `index.html`

---

## Support

For questions or issues:
1. Check the brand guide
2. Review component examples
3. Inspect existing implementations
4. Refer to CSS comments

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**License:** MIT
