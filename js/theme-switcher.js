/**
 * THEME SWITCHER
 * Handles theme switching between Pokémon, Mario, and Doraemon themes
 * Persists user theme preference in localStorage
 * 
 * Theme Configuration (Single Source of Truth):
 * - Pokémon (default): Yellow #F7D046 + Blue #2A75BB
 * - Mario: Red #E52521 + Blue #1E4ED8
 * - Doraemon: Light Blue #3BAFDA + White #FFFFFF
 * 
 * Each theme controls:
 * - Primary color (main brand color)
 * - Accent color (highlights, hover states)
 * - Hero avatar image
 * - One-liner text
 */

(function() {
    'use strict';
    
    // Central theme configuration object
    // Order: Pokémon (default) → Mario → Doraemon
    const THEMES = {
        POKEMON: 'pokemon',   // Yellow + Blue, playful & energetic
        MARIO: 'mario',       // Red + Blue, bold & classic
        DORAEMON: 'doraemon'  // Light Blue + White, friendly & simple
    };
    
    // Default theme: Pokémon loads on first visit
    const DEFAULT_THEME = THEMES.POKEMON;
    const STORAGE_KEY = 'portfolio-theme';
    
    /**
     * Get saved theme from localStorage or return default (Pokémon)
     * Fallback logic: Check saved preference → else default to Pokémon
     */
    function getSavedTheme() {
        const saved = localStorage.getItem(STORAGE_KEY);
        // If valid theme is saved, use it; otherwise default to Pokémon
        return Object.values(THEMES).includes(saved) ? saved : DEFAULT_THEME;
    }
    
    /**
     * Save theme to localStorage
     */
    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {
            console.warn('Could not save theme preference:', e);
        }
    }
    
    /**
     * Switch profile images based on theme
     * Shows only the image matching the active theme with smooth fade transition
     */
    function switchThemeImage(theme) {
        const images = document.querySelectorAll('[data-theme-image]');
        
        images.forEach(img => {
            const imageTheme = img.getAttribute('data-theme-image');
            
            if (imageTheme === theme) {
                // Show the active theme's image
                img.classList.add('active');
            } else {
                // Hide other theme images
                img.classList.remove('active');
            }
        });
    }
    
    /**
     * Switch hero one-liner based on theme
     * One-liner is theme flavor text that sits below the avatar
     * NOTE: This is separate from the description which is always visible
     * Shows only the one-liner matching the active theme with smooth fade transition
     * CRITICAL: Removes .active from ALL one-liners first, then adds to correct one
     */
    function switchThemeOneliner(theme) {
        const oneliners = document.querySelectorAll('[data-theme-oneliner]');
        
        // CRITICAL FIX: Remove .active from ALL one-liners first
        // This ensures no duplicates are visible
        oneliners.forEach(oneliner => {
            oneliner.classList.remove('active');
        });
        
        // Then add .active only to the matching theme's one-liner
        oneliners.forEach(oneliner => {
            const onelinerTheme = oneliner.getAttribute('data-theme-oneliner');
            
            if (onelinerTheme === theme) {
                // Show the active theme's one-liner
                oneliner.classList.add('active');
            }
        });
    }
    
    /**
     * Apply theme to document
     * Pokémon is default, so it doesn't need data-theme attribute
     */
    function applyTheme(theme) {
        // Remove all theme classes
        document.documentElement.removeAttribute('data-theme');
        
        // Apply new theme (Pokémon is default, others need attribute)
        if (theme !== DEFAULT_THEME) {
            document.documentElement.setAttribute('data-theme', theme);
        }
        
        // Switch theme-specific images (profile avatars)
        switchThemeImage(theme);
        
        // Switch theme-specific one-liner (flavor text below avatar)
        // NOTE: Description always stays visible - only one-liner changes
        switchThemeOneliner(theme);
        
        // Update active button state
        updateActiveButton(theme);
        
        // Save preference
        saveTheme(theme);
        
        // Announce theme change for screen readers
        announceThemeChange(theme);
    }
    
    /**
     * Update active state of theme buttons
     */
    function updateActiveButton(activeTheme) {
        const buttons = document.querySelectorAll('.theme-btn');
        buttons.forEach(button => {
            const buttonTheme = button.getAttribute('data-theme');
            if (buttonTheme === activeTheme) {
                button.classList.add('active');
                button.setAttribute('aria-pressed', 'true');
            } else {
                button.classList.remove('active');
                button.setAttribute('aria-pressed', 'false');
            }
        });
    }
    
    /**
     * Announce theme change for accessibility
     */
    function announceThemeChange(theme) {
        const announcement = document.getElementById('theme-announcement');
        if (announcement) {
            const themeName = theme.charAt(0).toUpperCase() + theme.slice(1);
            announcement.textContent = `${themeName} theme activated`;
        }
    }
    
    /**
     * Initialize theme switcher
     */
    function initThemeSwitcher() {
        // Apply saved theme immediately to prevent flash
        const currentTheme = getSavedTheme();
        applyTheme(currentTheme);
        
        // Set up event listeners for theme buttons
        const buttons = document.querySelectorAll('.theme-btn');
        buttons.forEach(button => {
            button.addEventListener('click', function() {
                const selectedTheme = this.getAttribute('data-theme');
                if (selectedTheme && Object.values(THEMES).includes(selectedTheme)) {
                    applyTheme(selectedTheme);
                }
            });
            
            // Add keyboard support
            button.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });
    }
    
    /**
     * Create live region for screen reader announcements
     */
    function createAnnouncementRegion() {
        if (!document.getElementById('theme-announcement')) {
            const announcement = document.createElement('div');
            announcement.id = 'theme-announcement';
            announcement.className = 'sr-only';
            announcement.setAttribute('role', 'status');
            announcement.setAttribute('aria-live', 'polite');
            announcement.setAttribute('aria-atomic', 'true');
            document.body.appendChild(announcement);
        }
    }
    
    /**
     * Initialize theme-specific content (images and one-liners)
     * Called after DOM is ready to ensure elements exist
     * NOTE: Only switches avatar images and one-liners
     * Description always stays visible
     */
    function initThemeContent() {
        const currentTheme = getSavedTheme();
        
        // Apply theme attribute immediately
        if (currentTheme !== DEFAULT_THEME) {
            document.documentElement.setAttribute('data-theme', currentTheme);
        }
        
        // Switch to the correct theme-specific images and one-liners
        switchThemeImage(currentTheme);
        switchThemeOneliner(currentTheme);
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            createAnnouncementRegion();
            initThemeSwitcher();
            initThemeContent();
        });
    } else {
        createAnnouncementRegion();
        initThemeSwitcher();
        initThemeContent();
    }
    
    // Apply theme attribute immediately to prevent flash
    // (Content switching happens in initThemeContent after DOM is ready)
    const savedTheme = getSavedTheme();
    if (savedTheme !== DEFAULT_THEME) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
    
})();
