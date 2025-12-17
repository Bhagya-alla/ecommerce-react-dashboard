# 🛒 Modern E-Commerce Dashboard

A stunning, feature-rich, and **fully accessible** e-commerce platform built with React, TypeScript, and Vite. This project showcases modern UI/UX patterns, smooth animations, WCAG 2.1 AA compliance, and a professional shopping experience.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-000000?style=for-the-badge&logo=react&logoColor=white)
![Accessibility](https://img.shields.io/badge/a11y-WCAG%202.1%20AA-green?style=for-the-badge)

## 🌐 Live Demo

Want to deploy your own? Check out the **[Deployment Guide](./DEPLOYMENT.md)** for step-by-step instructions!

## ✨ Features

### ♿ Accessibility First
- **WCAG 2.1 AA Compliant** - Meets international accessibility standards
- **Keyboard Navigation** - Full keyboard support with visible focus indicators
- **Screen Reader Optimized** - ARIA labels, live regions, and semantic HTML
- **Skip to Content** - Quick navigation for keyboard users
- **Focus Management** - Proper focus trap and return in modals
- **High Contrast** - Ensures readability for users with visual impairments
- **[Full Accessibility Documentation](./ACCESSIBILITY.md)**

### 🎨 Premium UI/UX
- **Smooth Animations** - Carefully crafted transitions and micro-interactions
- **Interactive Product Cards** - Hover effects with image zoom and card lift
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Glassmorphism** - Modern frosted glass effects on navigation
- **Dark Theme** - Professional dark color scheme with accent colors

### 🛍️ Shopping Experience
- **Smart Cart Management** - Real-time cart updates with quantity controls
- **Add to Cart Feedback** - Loading states and success animations
- **Cart Badge** - Animated badge showing item count
- **Toast Notifications** - Accessible, user-friendly success messages
- **Slide-in Cart Drawer** - Smooth drawer with backdrop blur and focus trap

### 🚀 Performance
- **Image Lazy Loading** - Optimized image loading with skeleton screens
- **Efficient State Management** - Zustand for minimal re-renders
- **Fast Development** - Vite for lightning-fast HMR
- **TypeScript** - Type safety throughout the application

### 📊 Admin Dashboard
- **Sales Analytics** - Key performance indicators
- **Order Management** - Track and manage orders
- **Product Overview** - Quick stats and insights
- **Chart Visualizations** - Sales trends and data visualization

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI library with hooks and modern patterns |
| **TypeScript** | Type safety and better developer experience |
| **Vite** | Next-generation frontend tooling |
| **React Router** | Client-side routing |
| **Zustand** | Lightweight state management |
| **Chart.js** | Data visualization for admin dashboard |
| **CSS3** | Custom animations and modern styling |

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ecommerce-react-dashboard.git

# Navigate to project directory
cd ecommerce-react-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at `http://localhost:5173`

## 📜 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Lint code
npm run lint
```

## 🎯 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx      # Accessible button component
│   ├── CartDrawer.tsx  # Shopping cart drawer with focus trap
│   ├── ProductCard.tsx # Product card with a11y labels
│   ├── SkipToContent.tsx # Skip navigation link
│   ├── VisuallyHidden.tsx # Screen reader only content
│   └── LiveRegion.tsx  # ARIA live region for announcements
├── routes/             # Page components
│   ├── Shop.tsx
│   ├── Product.tsx
│   ├── Checkout.tsx
│   └── AdminDashboard.tsx
├── store/              # State management
│   ├── cartStore.ts    # Shopping cart state
│   └── uiStore.ts      # UI state (drawer, toasts)
├── data/               # Static data
│   └── products.ts
├── styles/             # Global styles
│   ├── globals.css     # Global styles with a11y utilities
│   └── tokens.css      # Design tokens
├── App.tsx             # Root component with ARIA landmarks
└── main.tsx            # Application entry point
```

## ♿ Accessibility Components

### SkipToContent
Allows keyboard users to skip navigation and jump to main content.

### VisuallyHidden
Hides content visually while keeping it accessible to screen readers.

### LiveRegion
Announces dynamic content changes to assistive technologies.

See [ACCESSIBILITY.md](./ACCESSIBILITY.md) for complete accessibility documentation.

## 🎨 Key UI Components

### Product Card
- Image lazy loading with skeleton
- Hover effects (lift, shadow, zoom)
- Add to cart with loading/success states
- Product details and pricing

### Cart Drawer
- Smooth slide-in animation
- Quantity increment/decrement controls
- Real-time total calculation
- Item removal with confirmation
- Empty state with CTA

### Toast Notifications
- Auto-dismiss after 3 seconds
- Slide-in animation from right
- Manual close option
- Success feedback for user actions

## 🔧 Configuration

### Path Aliases
The project uses TypeScript path aliases for cleaner imports:

```typescript
import Button from '@/components/Button'
import { useCartStore } from '@/store/cartStore'
```

Configured in `tsconfig.json` and `vite.config.mts`.

### Design Tokens
CSS custom properties defined in `src/styles/tokens.css`:
- Colors (primary, accent, surface, borders)
- Spacing scale
- Border radius
- Box shadows

## 🌟 Highlights

### Animation Details
- **Card Hover**: 4px lift with enhanced shadow
- **Image Zoom**: 1.05x scale on hover
- **Button States**: Loading → Success with color change
- **Cart Badge**: Pop animation on count change
- **Toast**: Slide-in from right with fade
- **Drawer**: 300ms smooth slide with backdrop

### State Management
- **Cart Store**: Product management, quantities, totals
- **UI Store**: Drawer state, toast notifications
- **Computed Values**: Item count, cart total
- **Persistence**: Ready for localStorage integration

### Accessibility
- **WCAG 2.1 AA Compliant** - Meets international standards
- **ARIA labels and roles** - Complete semantic markup
- **Keyboard navigation** - Tab, Enter, Escape support
- **Focus management** - Visible indicators and focus trap
- **Screen reader support** - NVDA, JAWS, VoiceOver compatible
- **Semantic HTML** - Proper landmarks and headings
- **Skip to content link** - Quick navigation
- **Live regions** - Dynamic content announcements
- **High contrast ratios** - 4.5:1 for text, 3:1 for UI
- **See [ACCESSIBILITY.md](./ACCESSIBILITY.md)** for complete details

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Tab` | Navigate forward |
| `Shift + Tab` | Navigate backward |
| `Enter / Space` | Activate button/link |
| `Escape` | Close drawer/modal |

## 📱 Responsive Breakpoints

- **Desktop**: > 900px - Full layout
- **Tablet**: 640px - 900px - Adjusted grid
- **Mobile**: < 640px - Stacked layout

## 🧪 Testing

### Accessibility Testing
```bash
# Automated testing with axe
npm run test:a11y

# Manual testing checklist
- [ ] Test with keyboard only
- [ ] Test with screen reader (VoiceOver/NVDA)
- [ ] Test at 200% zoom
- [ ] Run Lighthouse accessibility audit
- [ ] Test with WAVE browser extension
```

## 🎯 Future Enhancements

- [ ] User authentication
- [ ] Product search and filtering
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Order history
- [ ] Payment integration
- [ ] Email notifications
- [ ] Multi-language support (i18n)
- [ ] Dark/Light theme toggle with preference detection
- [ ] Advanced analytics dashboard
- [ ] PWA support
- [ ] Advanced accessibility features (voice commands)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Accessibility Contributions
When contributing, please ensure:
- All new features maintain WCAG 2.1 AA compliance
- Keyboard navigation works correctly
- ARIA labels are appropriate
- Focus management is handled properly
- Test with screen readers

### Steps to Contribute
1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Built with ❤️ by [Your Name]

## 🙏 Acknowledgments

- Product images from [Unsplash](https://unsplash.com)
- Icons and emojis for visual enhancement
- React and Vite communities for excellent documentation
- Zustand for simple and effective state management

---

**⭐ If you found this project helpful, please consider giving it a star!**
