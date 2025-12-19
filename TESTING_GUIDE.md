# Theme System Testing Guide

Quick testing checklist to verify the multi-theme portfolio works correctly.

---

## ✅ Quick Visual Test

### 1. Open the Portfolio
1. Open `index.html` in your browser
2. Verify Mario theme is active by default (dark blue navigation, orange accents)

### 2. Test Theme Switching
1. Click "Pokémon" button in navigation
   - Navigation should turn slate blue
   - Accent should turn yellow
   - Background should turn cream colored
   - Profile image should become circular
   - Corners should be rounded

2. Click "Doraemon" button in navigation
   - Navigation should turn navy blue
   - Accent should turn light blue
   - Background should turn alice blue
   - Profile image should be circular
   - Corners should be very rounded (20px)
   - Shadows should be soft and blurred

3. Click "Mario" button to return
   - Should return to original pixelated style
   - Sharp corners
   - Grid background pattern
   - Bold offset shadows

### 3. Test Persistence
1. Switch to Pokémon theme
2. Refresh the page (F5 or Cmd+R)
3. Verify Pokémon theme is still active
4. Navigate to CV page
5. Verify Pokémon theme persists across pages
6. Navigate to Portfolio page
7. Verify theme still persists

### 4. Test All Pages
Visit each page and verify theme consistency:
- [ ] `index.html` - Home page
- [ ] `cv.html` - CV page  
- [ ] `quest.html` - Portfolio page

---

## 🎨 Theme-Specific Checks

### Mario Theme
- [ ] Navigation: Dark blue (#1a1c2c)
- [ ] Accent: Orange (#f4a261)
- [ ] Background: Light gray with grid pattern
- [ ] Borders: 4px, sharp corners
- [ ] Shadows: 8px offset with purple
- [ ] Profile: Square with pixelated rendering
- [ ] Buttons: Sharp corners, translate animation

### Pokémon Theme
- [ ] Navigation: Slate blue (#2c3e50)
- [ ] Accent: Yellow (#f1c40f)
- [ ] Background: Cream (#fef5e7) with diagonal stripes
- [ ] Borders: 3px, 12px rounded corners
- [ ] Shadows: Layered with depth effect
- [ ] Profile: Circular
- [ ] Buttons: Rounded, scale + lift animation
- [ ] Cards lift on hover

### Doraemon Theme
- [ ] Navigation: Navy (#1e3a5f)
- [ ] Accent: Light blue (#4a90e2) and red (#ff6b6b)
- [ ] Background: Alice blue (#f0f8ff) with dots
- [ ] Borders: 2px, 20px rounded corners
- [ ] Shadows: Soft blur, no hard edges
- [ ] Profile: Circular
- [ ] Buttons: Very rounded, gentle lift
- [ ] Smooth, calm animations

---

## 📱 Responsive Testing

### Desktop (> 768px)
- [ ] Theme switcher appears beside nav links
- [ ] All elements have proper spacing
- [ ] Shadows render correctly
- [ ] Profile image: 200x200px

### Tablet (768px)
- [ ] Navigation stacks vertically
- [ ] Theme switcher full width
- [ ] Reduced shadow sizes
- [ ] Profile image: 150x150px

### Mobile (< 480px)
- [ ] Compact theme buttons
- [ ] Single column layout
- [ ] Optimized spacing
- [ ] Profile image: 120x120px
- [ ] Theme switcher readable

**Test on:**
- [ ] Chrome DevTools (responsive mode)
- [ ] Actual mobile device
- [ ] Tablet (if available)

---

## ♿ Accessibility Testing

### Keyboard Navigation
1. Press Tab to focus first theme button
2. Verify visible focus outline (3px accent color)
3. Press Space or Enter to activate
4. Theme should change
5. Continue tabbing through all buttons
6. All should be keyboard accessible

### Screen Reader Testing (Optional)
If you have a screen reader:
1. Navigate to theme switcher
2. Verify buttons announce "Switch to [Theme] theme"
3. Verify `aria-pressed` state announces correctly
4. After switching, live region should announce change

### Color Contrast
Using a contrast checker tool:
- [ ] Mario: Text contrast > 7:1
- [ ] Pokémon: Text contrast > 7:1
- [ ] Doraemon: Text contrast > 7:1

### Reduced Motion
1. Enable "Reduce Motion" in system preferences:
   - **macOS:** System Preferences > Accessibility > Display > Reduce motion
   - **Windows:** Settings > Ease of Access > Display > Show animations
2. Refresh page
3. Verify transitions are minimal/instant

---

## 🔧 Developer Console Checks

### LocalStorage
1. Open browser DevTools (F12)
2. Go to Application > Local Storage
3. Switch themes
4. Verify `portfolio-theme` key updates correctly
5. Values should be: `mario`, `pokemon`, or `doraemon`

### Console Errors
1. Open Console tab in DevTools
2. Switch between themes
3. Verify no errors appear
4. Navigate between pages
5. Still no errors

### Network Tab
1. Open Network tab
2. Refresh page
3. Verify all resources load (CSS, JS, fonts, images)
4. No 404 errors

---

## 🐛 Common Issues & Fixes

### Theme doesn't switch
- **Check:** JavaScript file loaded correctly?
- **Fix:** Verify `<script src="js/theme-switcher.js"></script>` in HTML

### Theme doesn't persist
- **Check:** Browser allows localStorage?
- **Fix:** Not in private/incognito mode? Check browser settings.

### Buttons not clickable
- **Check:** JavaScript errors in console?
- **Fix:** Check browser console for errors

### Profile image not showing
- **Check:** Image path correct?
- **Fix:** Verify `Profile.png` is in root directory

### Colors look wrong
- **Check:** CSS file loaded?
- **Fix:** Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Rounded corners not working
- **Check:** Theme attribute applied?
- **Fix:** Inspect element, verify `data-theme="pokemon"` or `data-theme="doraemon"` on `<html>` tag

---

## ✨ Browser Compatibility

Test in multiple browsers:
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Android

**Minimum Requirements:**
- CSS Custom Properties support
- LocalStorage API
- ES6 JavaScript
- CSS Grid & Flexbox

---

## 🎯 Performance Check

### Loading Speed
1. Open DevTools > Network tab
2. Disable cache
3. Refresh page
4. Check load times:
   - CSS: < 100ms
   - JavaScript: < 50ms
   - Total page load: < 1s

### Theme Switch Speed
1. Open DevTools > Performance tab
2. Start recording
3. Click theme button
4. Stop recording
5. Theme change should be < 50ms

### Smooth Animations
- [ ] Transitions are smooth (60fps)
- [ ] No janky animations
- [ ] Hover effects responsive

---

## 📋 Final Checklist

Before considering the theme system complete:

### Functionality
- [ ] All three themes work
- [ ] Theme switching is instant
- [ ] Theme persists on refresh
- [ ] Theme persists across pages
- [ ] Active button highlights correctly

### Design
- [ ] Each theme has distinct personality
- [ ] Colors are pleasant and professional
- [ ] Animations are subtle and smooth
- [ ] Typography is readable in all themes
- [ ] No visual bugs or overlaps

### Accessibility
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Color contrast sufficient
- [ ] Reduced motion respected
- [ ] Screen reader compatible

### Responsive
- [ ] Works on desktop
- [ ] Works on tablet
- [ ] Works on mobile
- [ ] Theme switcher adapts properly
- [ ] All elements readable

### Cross-Browser
- [ ] Tested in Chrome
- [ ] Tested in Firefox
- [ ] Tested in Safari
- [ ] Works on mobile browsers

### Performance
- [ ] Fast loading
- [ ] Instant theme switching
- [ ] Smooth animations
- [ ] No console errors

---

## 🚀 Ready to Ship!

Once all tests pass:
1. Clear browser cache
2. Test one final time
3. Share portfolio with others
4. Gather feedback
5. Iterate if needed

---

**Testing completed by:** _____________  
**Date:** _____________  
**Browser(s) tested:** _____________  
**Device(s) tested:** _____________  

**Notes:**
_____________________________________________
_____________________________________________
_____________________________________________

---

Happy testing! 🎮⚡🔵
