# Quick Test: Hero Section Structure

## ⚡ 1-Minute Verification

### ✅ Check All 5 Elements Are Present

Open `index.html` and verify you see **ALL of these**:

1. **Name:** "Tanaya Shekatkar" (large heading) ✅
2. **Role:** "UX / Product Designer" (below name) ✅
3. **Avatar:** Profile image (200×200px circle) ✅
4. **One-liner:** Theme-based text (below image) ✅
5. **Description:** Full bio text starting with "Currently UX Designer..." ✅

**If you see all 5 elements → ✅ STRUCTURE CORRECT!**

---

## 🔄 Test Theme Switching

### Pokémon Theme (Default)
- **Avatar:** Pokemon image
- **One-liner:** *"I explore problems, train my skills, and evolve ideas into usable designs."*
- **Description:** *"Currently UX Designer (Working Student) at SAP Signavio..."* ✅ **Must be visible**

### Click "Mario" Button
- **Avatar changes to:** Mario image ✅
- **One-liner changes to:** *"I jump into problems, clear obstacles..."* ✅
- **Description stays the same:** *"Currently UX Designer..."* ✅ **Critical test!**
- **Name stays:** "Tanaya Shekatkar" ✅
- **Role stays:** "UX / Product Designer" ✅

### Click "Doraemon" Button
- **Avatar changes to:** Doraemon image ✅
- **One-liner changes to:** *"I use simple ideas and smart design..."* ✅
- **Description stays the same:** *"Currently UX Designer..."* ✅ **Critical test!**
- **Name stays:** "Tanaya Shekatkar" ✅
- **Role stays:** "UX / Product Designer" ✅

---

## 📋 Visual Hierarchy Check

From top to bottom, you should see:

```
TANAYA SHEKATKAR          ← Large heading
UX / Product Designer     ← Subtitle (colored)
                          
    [Avatar Image]        ← 200×200px, theme-based
                          
Theme-based one-liner     ← Medium weight, accent color
(changes with theme)      
                          
Currently UX Designer     ← Regular weight, full text
(Working Student) at      
SAP Signavio with 3+      
years...                  
                          
Master's student in       
User Experience...        
                          
[View CV] [Full Port]     ← Buttons
```

**If order matches → ✅ HIERARCHY CORRECT!**

---

## 🎯 Critical Tests

### Test 1: Description Never Disappears
1. Switch between all three themes
2. **Verify:** Full description visible in **every** theme
3. **Verify:** Description text never changes
4. **Verify:** Description is NOT replaced by one-liner

**Result:** Description always shows ✅

### Test 2: One-Liner vs Description
1. Count lines of text below avatar
2. **Should see:** One short line (one-liner) + Two longer lines (description)
3. **Total:** 3 distinct text blocks below avatar

**Result:** Both one-liner AND description present ✅

### Test 3: Mobile View
1. Resize browser to < 480px width
2. **Verify:** All 5 elements still visible
3. **Verify:** Description still fully readable
4. **Verify:** No text cut off or hidden

**Result:** Everything visible on mobile ✅

---

## ❌ What You Should NOT See

### These would indicate a problem:

- ❌ Only one-liner, no description
- ❌ Description disappears when switching themes
- ❌ Description replaced by one-liner
- ❌ Only 4 elements (something missing)
- ❌ One-liner above avatar
- ❌ Avatar after description

**If you see any of these → Something is wrong!**

---

## ✅ Success Checklist

All must be true:

- [ ] Name visible (never changes)
- [ ] Role visible (never changes)
- [ ] Avatar visible (changes with theme)
- [ ] One-liner visible (changes with theme)
- [ ] Description visible (never changes)
- [ ] Description is 2-3 full sentences
- [ ] One-liner is 1 short sentence
- [ ] Both one-liner AND description present
- [ ] Order: Name → Role → Avatar → One-liner → Description
- [ ] Works on mobile
- [ ] Smooth transitions

---

## 🐛 Quick Fixes

### If description is missing:
- Check `index.html` for `<div class="hero-description">`
- Verify it's NOT inside theme-switching logic
- Should be permanent, no `data-theme-*` attribute

### If one-liner missing:
- Check `index.html` for `<div class="hero-oneliner">`
- Should have three `<p>` tags with `data-theme-oneliner`

### If both merged into one:
- You need TWO separate `<div>` elements
- `.hero-oneliner` for theme-based text
- `.hero-description` for permanent text

---

## ⚡ One-Line Test

**Open page → Count text sections below avatar → Should be 2 (one-liner + description)**

If you count 2 sections → ✅ **PERFECT!**  
If you count 1 section → ❌ **Missing content!**

---

**Test completed:** _______________  
**All 5 elements visible:** ✅  
**Description persists:** ✅  
**One-liner switches:** ✅  
**Structure correct:** ✅
