# Command Palette Feature

## Overview
Fast, keyboard-driven navigation inspired by modern documentation sites like Next.js, Tailwind CSS, Linear, and Vercel. Features a clean, minimal design with flat UI and subtle interactions.

## Design Philosophy
- **Minimal & Flat** - No heavy glows or flashy effects
- **Documentation-native** - Clean, professional aesthetic
- **Keyboard-first** - Built for power users
- **Accessible** - Full keyboard navigation support

## Usage

### Desktop
Press **`⊞ Win + K`** (Windows/Linux) or **`⌘ K`** (macOS) to open the command palette.

The keyboard shortcut is displayed in the top-right corner of the search bar for easy reference.

### Mobile
Tap the command button (⌘ icon) in the bottom-right corner.

## Features

### 🔍 **Real-time Search**
Type to instantly filter commands. Search works across:
- Command names
- Categories
- Keywords

### ⌨️ **Keyboard Navigation**
- **`↑` / `↓`** - Navigate between commands
- **`Enter`** - Execute selected command
- **`Esc`** - Close palette

### 🎯 **Available Commands**

#### Navigation
- **Go to Home** - Jump to the top section
- **Open Terminal** - Navigate to interactive terminal
- **View Projects** - Browse portfolio projects
- **View Skills** - See technical skills
- **View Experience** - Check work history
- **View GitHub Activity** - See contribution graph
- **About Me** - Learn more about the developer

#### Actions
- **Contact / Get in Touch** - Open contact section
- **Open Resume** - Download CV/Resume
- **Open GitHub Profile** - Visit GitHub
- **Open LinkedIn Profile** - Visit LinkedIn

### 🎨 **Design System**
- **Flat, minimal UI** - Clean slate-900 background
- **Soft borders** - Subtle slate-700 separators
- **No heavy glow effects** - Professional and refined
- **Documentation-style kbd elements** - Rounded keycaps with light borders
- **Smooth animations** - Quick fade + scale (150ms)
- **Backdrop blur** - Subtle background blur when open
- **Category grouping** - Commands organized by type
- **Sticky category headers** - Easy navigation in long lists
- **Active state indicators** - Cyan accent on selected items
- **Background scroll lock** - Prevents page scrolling when open

### 📱 **Mobile Optimizations**
- **Square command button** - Clean, minimal trigger in bottom-right
- **Touch-friendly targets** - Minimum 44px tap areas
- **Responsive layout** - Adapts to screen size
- **Smooth scrolling** - Optimized for mobile browsers
- **Native feel** - Documentation-style even on mobile

## Visual Design

### Color Palette
- **Background**: `slate-900` (#0f172a)
- **Borders**: `slate-700` (#334155)
- **Text**: `slate-100` (primary), `slate-300` (secondary), `slate-500` (muted)
- **Accent**: `cyan-400` (#22d3ee) for icons
- **Active state**: `slate-800` background
- **Hover state**: `slate-800/50` semi-transparent

### Typography
- **Font**: Inter (sans-serif) for clean, modern look
- **Sizes**: 14px base, 12px labels, 10px hints
- **Weights**: 400 (normal), 500 (medium), 600 (semibold)

### Keyboard Shortcuts Display
Styled like modern documentation sites:
- Light slate-800 background
- Soft slate-700 borders
- Subtle shadow for depth
- Rounded corners (6px)
- Centered text with proper padding
- Muted slate-400 text color

### Animations
- **Open/Close**: 150ms fade + scale (0.98)
- **Easing**: Cubic bezier (0.16, 1, 0.3, 1) for smooth motion
- **Hover**: Instant color transitions
- **No bouncy effects** - Professional, documentation-style

## Implementation Details

### Component Location
```
src/components/CommandPalette.jsx
```

### Integration
Integrated in `App.jsx` with Lenis smooth scroll support:
```jsx
<CommandPalette scrollToSection={scrollToSection} />
```

### Keyboard Shortcuts
Uses `metaKey` (Mac) and `ctrlKey` (Windows/Linux) detection:
```javascript
if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
  e.preventDefault();
  setIsOpen(prev => !prev);
}
```

### Command Structure
```javascript
{
  id: 'unique-id',
  label: 'Display Name',
  icon: ReactIconComponent,
  action: 'navigate' | 'link',
  target: '#section-id' | 'https://url',
  category: 'Navigation' | 'Actions' | 'Social',
  keywords: ['searchable', 'terms']
}
```

## Customization

### Adding New Commands
Edit the `COMMANDS` array in `CommandPalette.jsx`:

```javascript
{
  id: 'custom-command',
  label: 'Custom Action',
  icon: FiIcon,
  action: 'navigate', // or 'link'
  target: '#custom-section',
  category: 'Navigation',
  keywords: ['custom', 'action']
}
```

### Styling
Uses Tailwind CSS classes for a clean, documentation-style design:
- `bg-slate-900` - Dark, flat background
- `border-slate-700` - Soft borders
- `text-slate-*` - Professional gray scale
- `rounded-xl` - Modern rounded corners
- Minimal shadows - No heavy glow effects
- Flat design - No gradients or complex effects

## Browser Support
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility
- Keyboard-only navigation support
- Screen reader friendly labels
- Focus management
- Escape key to close
- Prevent background scroll when open

## Performance
- Lazy filtering (updates on keystroke)
- Smooth animations with optimized easing curves
- Efficient re-renders with React hooks
- Background scroll prevention without layout shift
- Fast 150ms transitions for snappy feel

## Inspiration
Designed to match the aesthetic of:
- Next.js Documentation
- Tailwind CSS Docs
- Linear Command Menu
- Vercel Documentation
- Stripe Documentation
- GitHub Command Palette (K shortcut)

The design prioritizes **clarity, speed, and professionalism** over flashy effects.

---

**Pro Tip:** Press `⊞ Win + K` or `⌘ K` anywhere on the site for instant navigation! ⚡

