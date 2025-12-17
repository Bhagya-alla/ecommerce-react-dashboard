# ♿ Accessibility Features

This project follows WCAG 2.1 Level AA standards and implements comprehensive accessibility patterns.

## 🎯 Accessibility Features Implemented

### 1. **Semantic HTML**
- Proper use of semantic elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`)
- Meaningful heading hierarchy (h1 → h2 → h3)
- Landmark roles for screen readers

### 2. **Keyboard Navigation**
- All interactive elements are keyboard accessible
- Focus indicators with `:focus-visible` for keyboard users
- Skip to main content link
- Logical tab order throughout the application
- ESC key closes modal/drawer

### 3. **Screen Reader Support**
- ARIA labels on all interactive elements
- ARIA live regions for dynamic content
- Proper alt text for images
- Descriptive button labels
- Status announcements for cart operations

### 4. **Visual Accessibility**
- High contrast ratios (WCAG AA compliant)
- Focus indicators visible on all interactive elements
- No content only conveyed through color
- Visually hidden class for screen-reader-only content
- Loading states with proper announcements

### 5. **Interactive Elements**
- Clear hover and focus states
- Disabled button states properly communicated
- Form controls with labels
- Error messages associated with form fields

### 6. **Dynamic Content**
- Toast notifications with `role="status"`
- Cart updates announced to screen readers
- Live region for cart count updates
- Loading states properly announced

## 🔧 Accessibility Components

### SkipToContent
Allows keyboard users to skip navigation and jump directly to main content.

```tsx
<SkipToContent />
```

### VisuallyHidden
Hides content visually while keeping it available for screen readers.

```tsx
<VisuallyHidden>Additional context for screen readers</VisuallyHidden>
```

### LiveRegion
Announces dynamic changes to screen reader users.

```tsx
<LiveRegion message="Item added to cart" politeness="polite" />
```

## 📋 ARIA Attributes Used

| Attribute | Purpose | Usage |
|-----------|---------|-------|
| `aria-label` | Provides accessible name | Buttons, links without visible text |
| `aria-labelledby` | References element that labels | Product cards, sections |
| `aria-live` | Announces dynamic changes | Toast notifications, status updates |
| `aria-expanded` | Indicates expanded state | Cart drawer button |
| `aria-haspopup` | Indicates popup/dialog | Cart button |
| `aria-current` | Indicates current page | Navigation links |
| `aria-hidden` | Hides decorative elements | Icons, skeleton loaders |
| `role` | Defines element role | Dialog, status, region |

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Tab` | Navigate forward through interactive elements |
| `Shift + Tab` | Navigate backward through interactive elements |
| `Enter / Space` | Activate buttons and links |
| `Escape` | Close cart drawer |

## 🎨 Focus Management

- **Focus Indicators**: 3px solid outline with 2px offset
- **Focus-Visible**: Only shows outline for keyboard users, not mouse clicks
- **Focus Trap**: Cart drawer traps focus when open
- **Focus Return**: Returns focus to trigger button when drawer closes

## 🧪 Testing

### Automated Testing
- Use axe DevTools browser extension
- Run Lighthouse accessibility audit
- Use WAVE browser extension

### Manual Testing
- Test with keyboard only (no mouse)
- Test with screen reader (NVDA, JAWS, VoiceOver)
- Test with 200% zoom
- Test with high contrast mode

### Screen Reader Testing
```bash
# macOS VoiceOver
Cmd + F5

# Windows NVDA
Ctrl + Alt + N
```

## 🎯 WCAG 2.1 Compliance

### Level A ✅
- [x] Keyboard accessible
- [x] No keyboard traps
- [x] Timing adjustable
- [x] Alt text for images
- [x] Color not sole indicator

### Level AA ✅
- [x] Contrast ratio 4.5:1 for text
- [x] Contrast ratio 3:1 for UI components
- [x] Text resize up to 200%
- [x] Meaningful link text
- [x] Multiple ways to find pages

## 📚 Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM](https://webaim.org/)
- [A11y Project](https://www.a11yproject.com/)

## 🐛 Reporting Accessibility Issues

If you find an accessibility issue, please report it with:
1. Steps to reproduce
2. Expected behavior
3. Assistive technology used (if applicable)
4. Browser and OS information
