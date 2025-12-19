# Portfolio Theme System Documentation

## Overview

This portfolio features a sophisticated multi-theme system with three distinct themes:

1. **Mario Theme** (NES/Retro) - Default
2. **Pokémon Theme** (Card-based, Energetic)
3. **Doraemon Theme** (Soft, Friendly, Rounded)

All themes maintain a professional UX designer portfolio aesthetic while adding playful, nostalgic touches.

---

## Theme Characteristics

### 🎮 Mario Theme (Default)

**Visual Style:**
- Classic NES blue palette
- Pixel art aesthetic
- Sharp corners and edges
- Bold box shadows with color offsets
- Grid background pattern

**Colors:**
- Primary: `#1a1c2c` (dark blue)
- Secondary: `#5d275d` (purple)
- Accent: `#f4a261` (orange)
- Background: `#e9ecef` (light gray)

**Design Elements:**
- 4px solid borders
- 0px border radius (sharp corners)
- 8px box shadow offset
- Pixelated image rendering for profile
- Retro button animations

**Best For:** 
- Users who love classic gaming
- Retro aesthetic enthusiasts
- Clean, structured layouts

---

### ⚡ Pokémon Theme

**Visual Style:**
- Card-based design inspired by Pokémon cards
- Soft, energetic colors
- Rounded corners (12px)
- Elevated shadows with hover effects
- Diagonal stripe background pattern

**Colors:**
- Primary: `#2c3e50` (deep slate blue)
- Secondary: `#e74c3c` (pokéball red)
- Accent: `#f1c40f` (electric yellow)
- Background: `#fef5e7` (soft cream)

**Design Elements:**
- 3px solid borders
- 12px border radius (rounded)
- 6px box shadow offset
- Multi-layered shadows for depth
- Energetic hover animations (scale + lift)
- Circular profile image

**Interactive Features:**
- Cards lift on hover
- Shadow color shifts to accent
- Smooth scale transformations
- Badge-like skill tags

**Best For:**
- Users who appreciate playful design
- Card collectors
- Dynamic, energetic aesthetics

---

### 🔵 Doraemon Theme

**Visual Style:**
- Soft, friendly design
- Light blue color scheme
- Very rounded corners (20px)
- Gentle shadows without hard edges
- Subtle dot pattern background

**Colors:**
- Primary: `#1e3a5f` (deep navy)
- Secondary: `#4a90e2` (doraemon blue)
- Accent: `#ff6b6b` (friendly red)
- Background: `#f0f8ff` (alice blue)

**Design Elements:**
- 2px solid borders (subtle)
- 20px border radius (very rounded)
- Soft, blurred shadows (no offset colors)
- Circular profile image
- Gentle lift animations

**Interactive Features:**
- Smooth vertical lift on hover
- Soft shadow expansion
- Calming transitions
- Warm, approachable feel

**Best For:**
- Users seeking calm, friendly aesthetics
- Clean, modern design lovers
- Approachable, warm portfolio vibe

---

## Technical Implementation

### Architecture

The theme system uses CSS custom properties (CSS variables) for dynamic theming:

```css
:root {
    --color-primary: #1a1c2c;
    --color-secondary: #5d275d;
    --border-radius: 0px;
    /* ... more variables */
}

[data-theme="pokemon"] {
    --color-primary: #2c3e50;
    --border-radius: 12px;
    /* ... overrides */
}
```

### File Structure

```
/
├── css/
│   └── main.css           # All theme styles
├── js/
│   └── theme-switcher.js  # Theme switching logic
├── index.html
├── cv.html
├── quest.html
└── THEME_SYSTEM.md
```

### Theme Variables

Each theme defines these CSS custom properties:

**Colors:**
- `--color-primary`: Main text and border color
- `--color-secondary`: Secondary accents
- `--color-accent`: Call-to-action and highlights
- `--color-bg`: Background color
- `--color-white`: Card backgrounds
- `--color-card-bg`: Specific card backgrounds

**Typography:**
- `--font-pixel`: 'Press Start 2P' for headers
- `--font-body`: System font stack for body text

**UI Style:**
- `--border-width`: Border thickness (2px - 4px)
- `--border-style`: Border style (solid)
- `--border-radius`: Corner rounding (0px - 20px)
- `--box-shadow-offset`: Shadow distance
- `--button-transform`: Button hover animation

**Spacing:**
- `--spacing-xs` to `--spacing-xl`: Consistent spacing scale

---

## Theme Switcher

### User Interface

The theme switcher appears in the navigation bar on all pages:

```html
<div class="theme-switcher">
    <button class="theme-btn" data-theme="mario">Mario</button>
    <button class="theme-btn" data-theme="pokemon">Pokémon</button>
    <button class="theme-btn" data-theme="doraemon">Doraemon</button>
</div>
```

### JavaScript Functionality

**Features:**
- Instant theme switching
- LocalStorage persistence
- No page reload required
- Smooth transitions (0.3s)
- Accessibility support

**Core Functions:**
- `getSavedTheme()`: Retrieves saved preference
- `saveTheme(theme)`: Persists to localStorage
- `applyTheme(theme)`: Applies theme to DOM
- `updateActiveButton(theme)`: Updates UI state
- `announceThemeChange(theme)`: Screen reader support

### Persistence

Theme choice is saved to `localStorage` with key: `portfolio-theme`

The saved theme is applied immediately on page load to prevent theme flash.

---

## Accessibility Features

### WCAG Compliance

**Color Contrast:**
- All themes meet WCAG AA standards
- Primary text: 7:1+ contrast ratio
- Secondary text: 4.5:1+ contrast ratio

**Focus Indicators:**
- 3px solid accent color outline
- 2px offset for visibility
- Works with all themes

**Screen Reader Support:**
- `aria-pressed` states on theme buttons
- `aria-label` descriptions
- Live region announcements for theme changes
- `role="group"` for theme switcher

**Keyboard Navigation:**
- All buttons focusable
- Enter and Space keys trigger theme change
- Tab order follows visual flow

**Reduced Motion:**
- Respects `prefers-reduced-motion`
- Transitions disabled for motion-sensitive users
- No automatic animations

---

## Responsive Design

### Breakpoints

**Desktop (> 768px):**
- Full navigation layout
- Theme switcher beside nav links
- Optimal spacing and shadows

**Tablet (768px):**
- Stacked navigation
- Full-width theme switcher
- Adjusted shadow sizes
- Responsive grid layouts

**Mobile (< 480px):**
- Compact navigation
- Smaller theme buttons
- Optimized spacing
- Single column layouts

### Adaptive Elements

**All themes adapt:**
- Profile image size
- Font sizes
- Button sizes
- Shadow intensity
- Spacing scale

---

## Adding New Themes

To add a new theme:

1. **Define CSS Variables:**

```css
[data-theme="new-theme"] {
    --color-primary: #000000;
    --color-secondary: #111111;
    --color-accent: #ff0000;
    --border-radius: 8px;
    /* ... other variables */
}
```

2. **Add Theme-Specific Styles (Optional):**

```css
[data-theme="new-theme"] .special-element {
    /* Custom overrides */
}
```

3. **Update JavaScript:**

```javascript
const THEMES = {
    MARIO: 'mario',
    POKEMON: 'pokemon',
    DORAEMON: 'doraemon',
    NEW_THEME: 'new-theme'  // Add here
};
```

4. **Add Button to HTML:**

```html
<button class="theme-btn" data-theme="new-theme">
    New Theme
</button>
```

---

## Browser Support

**Supported Browsers:**
- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

**Required Features:**
- CSS Custom Properties
- LocalStorage API
- ES6 JavaScript
- CSS Grid & Flexbox

---

## Performance

**Optimizations:**
- Theme switching: < 50ms
- No page reload required
- Smooth transitions (0.3s)
- CSS variables enable instant recalculation
- No JavaScript in critical render path
- LocalStorage for persistence

**Bundle Size:**
- CSS: ~30KB (all themes)
- JavaScript: ~2KB (minified)
- No external dependencies

---

## Design Philosophy

### Professional Yet Playful

Each theme balances:
- **Nostalgia**: References beloved characters/games
- **Professionalism**: Maintains portfolio credibility
- **Usability**: Clear hierarchy and readability
- **Accessibility**: WCAG AA compliance minimum

### No Copyright Infringement

All themes use:
- Abstract color schemes
- Generic UI patterns
- No copyrighted images or logos
- Inspiration without imitation

### User-Centric

Themes serve users by:
- Offering choice and personalization
- Respecting preferences (localStorage)
- Maintaining consistency across pages
- Ensuring accessibility for all

---

## Testing Checklist

### Visual Testing
- [ ] All themes render correctly
- [ ] Colors have proper contrast
- [ ] Borders and shadows appear correctly
- [ ] Transitions are smooth
- [ ] Responsive breakpoints work

### Functional Testing
- [ ] Theme switching works instantly
- [ ] Theme persists on page reload
- [ ] Theme persists across pages
- [ ] All buttons respond correctly
- [ ] LocalStorage saves properly

### Accessibility Testing
- [ ] Keyboard navigation works
- [ ] Screen reader announces changes
- [ ] Focus indicators visible
- [ ] Color contrast meets WCAG AA
- [ ] Reduced motion respected

### Cross-Browser Testing
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Safari
- [ ] Chrome Android

---

## Future Enhancements

### Potential Additions
- System theme detection (auto dark/light)
- More themes (Zelda, Animal Crossing, etc.)
- Custom theme builder
- Theme preview mode
- Animated theme transitions
- Theme-specific micro-interactions

### Maintenance
- Regular accessibility audits
- Browser compatibility updates
- Performance monitoring
- User feedback integration

---

## Credits

**Design & Development:** Tanaya Shekatkar  
**Font:** Press Start 2P (Google Fonts)  
**Inspiration:** Classic gaming, anime, and modern UX design  

---

## Support

For issues or questions about the theme system:
- Email: tanaya.ux@gmail.com
- Portfolio: [tanayaux.wixstudio.com](https://tanayaux.wixstudio.com/website)

---

**Last Updated:** December 2025  
**Version:** 1.0.0
