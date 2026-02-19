# 🛡️ Sentinel UI - Brand & Design System Guide

## Brand Identity

### Name: **Sentinel UI**
**Tagline:** *"Vigilant. Precise. Secure."*

### Brand Story
Sentinel UI is a modern design system built for mission-critical GPS security monitoring. Like a watchful guardian, it provides clear visibility, instant alerts, and unwavering protection against GPS threats. The design language emphasizes clarity, precision, and trust.

---

## 🎨 Color Palette

### Primary Colors
```css
--sentinel-primary: #6c5ce7;      /* Deep Purple - Authority, Trust */
--sentinel-secondary: #48dbfb;    /* Cyan Blue - Technology, Clarity */
--sentinel-accent: #ff6b6b;       /* Alert Red - Danger, Attention */
```

### Semantic Colors
```css
/* Status Colors */
--sentinel-success: #26de81;      /* Green - Safe, Confirmed */
--sentinel-warning: #feca57;      /* Amber - Caution, Monitor */
--sentinel-danger: #ff6b6b;       /* Red - Critical, Alert */
--sentinel-info: #48dbfb;         /* Blue - Information */

/* Neutral Colors */
--sentinel-dark: #0a0e27;         /* Deep Space Blue */
--sentinel-darker: #050814;       /* Void Black */
--sentinel-light: #f8f9fa;        /* Cloud White */
--sentinel-gray: #8395a7;         /* Steel Gray */
```

### Gradient Palette
```css
--sentinel-gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--sentinel-gradient-cyber: linear-gradient(135deg, #6c5ce7 0%, #48dbfb 100%);
--sentinel-gradient-alert: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
--sentinel-gradient-success: linear-gradient(135deg, #26de81 0%, #20bf6b 100%);
--sentinel-gradient-dark: linear-gradient(135deg, #0a0e27 0%, #1a1a2e 100%);
```

---

## 🔤 Typography

### Font Stack
```css
--sentinel-font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--sentinel-font-mono: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;
--sentinel-font-display: 'Space Grotesk', 'Inter', sans-serif;
```

### Type Scale
```css
--sentinel-text-xs: 0.75rem;      /* 12px - Labels, captions */
--sentinel-text-sm: 0.875rem;     /* 14px - Body small */
--sentinel-text-base: 1rem;       /* 16px - Body text */
--sentinel-text-lg: 1.125rem;     /* 18px - Subheadings */
--sentinel-text-xl: 1.25rem;      /* 20px - Headings */
--sentinel-text-2xl: 1.5rem;      /* 24px - Page titles */
--sentinel-text-3xl: 2rem;        /* 32px - Hero text */
--sentinel-text-4xl: 2.5rem;      /* 40px - Display */
```

### Font Weights
```css
--sentinel-weight-light: 300;
--sentinel-weight-normal: 400;
--sentinel-weight-medium: 500;
--sentinel-weight-semibold: 600;
--sentinel-weight-bold: 700;
--sentinel-weight-black: 900;
```

---

## 📐 Spacing System

### Base Unit: 4px
```css
--sentinel-space-1: 0.25rem;   /* 4px */
--sentinel-space-2: 0.5rem;    /* 8px */
--sentinel-space-3: 0.75rem;   /* 12px */
--sentinel-space-4: 1rem;      /* 16px */
--sentinel-space-5: 1.25rem;   /* 20px */
--sentinel-space-6: 1.5rem;    /* 24px */
--sentinel-space-8: 2rem;      /* 32px */
--sentinel-space-10: 2.5rem;   /* 40px */
--sentinel-space-12: 3rem;     /* 48px */
--sentinel-space-16: 4rem;     /* 64px */
```

---

## 🎭 Component Styles

### Border Radius
```css
--sentinel-radius-sm: 6px;     /* Small elements */
--sentinel-radius-md: 12px;    /* Cards, buttons */
--sentinel-radius-lg: 16px;    /* Large cards */
--sentinel-radius-xl: 24px;    /* Hero sections */
--sentinel-radius-full: 9999px; /* Pills, avatars */
```

### Shadows
```css
--sentinel-shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.1);
--sentinel-shadow-md: 0 4px 16px rgba(0, 0, 0, 0.15);
--sentinel-shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.2);
--sentinel-shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.25);
--sentinel-shadow-glow: 0 0 20px rgba(108, 92, 231, 0.4);
--sentinel-shadow-alert: 0 0 30px rgba(255, 107, 107, 0.5);
```

### Transitions
```css
--sentinel-transition-fast: 150ms ease-in-out;
--sentinel-transition-base: 250ms ease-in-out;
--sentinel-transition-slow: 400ms ease-in-out;
--sentinel-transition-bounce: 500ms cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

---

## 🎨 Design Principles

### 1. **Clarity First**
- Information hierarchy is paramount
- Use whitespace generously
- Clear visual feedback for all interactions

### 2. **Precision Matters**
- Pixel-perfect alignment
- Consistent spacing
- Attention to micro-interactions

### 3. **Trust Through Design**
- Professional color palette
- Reliable, predictable patterns
- No surprises, clear expectations

### 4. **Performance Focused**
- Smooth 60fps animations
- Optimized loading states
- Progressive enhancement

### 5. **Accessible by Default**
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader friendly

---

## 🧩 Component Library

### Buttons
```css
.sentinel-btn {
  padding: 12px 24px;
  border-radius: var(--sentinel-radius-md);
  font-weight: var(--sentinel-weight-semibold);
  transition: all var(--sentinel-transition-base);
  cursor: pointer;
  border: none;
  font-family: var(--sentinel-font-primary);
}

.sentinel-btn-primary {
  background: var(--sentinel-gradient-primary);
  color: white;
  box-shadow: var(--sentinel-shadow-md);
}

.sentinel-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--sentinel-shadow-lg);
}

.sentinel-btn-ghost {
  background: transparent;
  border: 2px solid var(--sentinel-primary);
  color: var(--sentinel-primary);
}
```

### Cards
```css
.sentinel-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--sentinel-radius-lg);
  padding: var(--sentinel-space-6);
  box-shadow: var(--sentinel-shadow-md);
  transition: all var(--sentinel-transition-base);
}

.sentinel-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--sentinel-shadow-lg);
  border-color: rgba(108, 92, 231, 0.3);
}
```

### Status Indicators
```css
.sentinel-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: var(--sentinel-radius-full);
  font-size: var(--sentinel-text-sm);
  font-weight: var(--sentinel-weight-semibold);
}

.sentinel-status-safe {
  background: rgba(38, 222, 129, 0.2);
  color: var(--sentinel-success);
  border: 1px solid var(--sentinel-success);
}

.sentinel-status-alert {
  background: rgba(255, 107, 107, 0.2);
  color: var(--sentinel-danger);
  border: 1px solid var(--sentinel-danger);
  animation: sentinel-pulse 2s ease-in-out infinite;
}
```

---

## 🎬 Animation Library

### Keyframes
```css
@keyframes sentinel-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
}

@keyframes sentinel-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(108, 92, 231, 0.3); }
  50% { box-shadow: 0 0 40px rgba(108, 92, 231, 0.6); }
}

@keyframes sentinel-slide-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes sentinel-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes sentinel-scan {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100%); }
}
```

---

## 🎯 Icon System

### Icon Style
- **Line weight:** 2px
- **Corner radius:** 2px
- **Size scale:** 16px, 20px, 24px, 32px, 48px
- **Style:** Outlined, consistent stroke

### Primary Icons
```
🛡️ Shield - Security, Protection
📡 Satellite - GPS, Signal
⚠️ Alert Triangle - Warning
✓ Checkmark - Success, Verified
📊 Chart - Analytics, Data
🎯 Target - Precision, Focus
🔍 Search - Discovery, Find
⚙️ Gear - Settings, Config
📍 Pin - Location, Position
🌐 Globe - Global, Network
```

---

## 📱 Responsive Breakpoints

```css
--sentinel-breakpoint-xs: 320px;   /* Mobile small */
--sentinel-breakpoint-sm: 640px;   /* Mobile */
--sentinel-breakpoint-md: 768px;   /* Tablet */
--sentinel-breakpoint-lg: 1024px;  /* Desktop */
--sentinel-breakpoint-xl: 1280px;  /* Large desktop */
--sentinel-breakpoint-2xl: 1536px; /* Extra large */
```

---

## 🎨 Dark Mode (Default)

### Background Layers
```css
--sentinel-bg-primary: #0a0e27;
--sentinel-bg-secondary: #1a1a2e;
--sentinel-bg-tertiary: #16213e;
--sentinel-bg-elevated: rgba(255, 255, 255, 0.05);
```

### Text Colors
```css
--sentinel-text-primary: #ffffff;
--sentinel-text-secondary: rgba(255, 255, 255, 0.7);
--sentinel-text-tertiary: rgba(255, 255, 255, 0.5);
--sentinel-text-disabled: rgba(255, 255, 255, 0.3);
```

---

## 🎭 Glassmorphism Effect

```css
.sentinel-glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
```

---

## 🎯 Usage Guidelines

### Do's ✅
- Use consistent spacing from the spacing system
- Apply shadows to create depth hierarchy
- Animate state changes for better UX
- Use semantic colors for status indicators
- Maintain 4.5:1 contrast ratio minimum

### Don'ts ❌
- Don't use arbitrary spacing values
- Don't mix different animation timings
- Don't use colors outside the palette
- Don't create new component variants without reason
- Don't sacrifice accessibility for aesthetics

---

## 🚀 Implementation Checklist

### Phase 1: Foundation
- [ ] Import design tokens
- [ ] Set up CSS variables
- [ ] Configure typography
- [ ] Implement color system

### Phase 2: Components
- [ ] Button variants
- [ ] Card styles
- [ ] Form elements
- [ ] Navigation components

### Phase 3: Patterns
- [ ] Status indicators
- [ ] Data visualization
- [ ] Loading states
- [ ] Error states

### Phase 4: Polish
- [ ] Animations
- [ ] Micro-interactions
- [ ] Accessibility audit
- [ ] Performance optimization

---

## 📚 Resources

### Design Files
- Figma Component Library (Coming Soon)
- Icon Pack (Coming Soon)
- Brand Assets (Coming Soon)

### Code
- CSS Variables File: `sentinel-tokens.css`
- Component Library: `sentinel-components.css`
- Animation Library: `sentinel-animations.css`

---

## 🎨 Logo Concept

```
   ╔═══════╗
   ║  🛡️   ║  SENTINEL
   ║ ▓▓▓▓▓ ║  UI
   ╚═══════╝
```

**Logo Elements:**
- Shield icon (protection)
- Radar scan lines (monitoring)
- Geometric precision (accuracy)
- Bold, technical typography

---

## 📞 Brand Voice

### Tone
- **Professional** but not corporate
- **Confident** but not arrogant
- **Technical** but not jargon-heavy
- **Helpful** but not condescending

### Example Copy
- ✅ "Threat detected. Taking action."
- ✅ "Your systems are secure."
- ✅ "Monitoring 24/7 for your safety."
- ❌ "Uh oh! Something went wrong!"
- ❌ "Oops! Try again later."

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**Maintained by:** GPSWise Aero Team
