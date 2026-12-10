# Portfolio Refactoring Guide

## 📋 Overview

This guide documents the complete refactoring of the Anuj Portfolio from a monolithic component structure to a scalable, maintainable architecture following industry best practices.

## 🎯 Refactoring Goals

- ✅ **Component Composition**: Break large components into smaller, focused pieces
- ✅ **Data Separation**: Move all data to `/utils/`, config to `/config/`
- ✅ **Reusable Components**: Create common UI building blocks
- ✅ **Custom Hooks**: Extract complex logic from components
- ✅ **Clear Organization**: Logical folder structure with intuitive naming
- ✅ **Documentation**: Comprehensive JSDoc comments

## 📁 New Folder Structure

```
src/
├── components/
│   ├── common/              # Reusable UI components
│   │   ├── Button.jsx       ✅ DONE
│   │   ├── Card.jsx         ✅ DONE
│   │   ├── Badge.jsx        ✅ DONE
│   │   ├── SectionHeader.jsx ✅ DONE
│   │   └── LoadingSpinner.jsx ✅ DONE
│   │
│   ├── layout/              # Layout components
│   │   ├── Navigation.jsx   ✅ DONE
│   │   ├── Footer.jsx       ✅ DONE
│   │   ├── ScrollToTop.jsx  ✅ DONE
│   │   └── BackgroundPattern.jsx ✅ DONE
│   │
│   └── sections/            # Page sections (broken into sub-components)
│       ├── Hero/
│       │   ├── index.jsx             ✅ DONE
│       │   ├── HeroContent.jsx       ✅ DONE
│       │   └── SocialLinks.jsx       ✅ DONE
│       │
│       ├── Terminal/
│       │   ├── index.jsx             ✅ DONE
│       │   ├── TerminalHeader.jsx    ✅ DONE
│       │   ├── TerminalOutput.jsx    ✅ DONE
│       │   └── TerminalInput.jsx     ✅ DONE
│       │
│       ├── About/
│       │   ├── index.jsx             ⏳ TODO
│       │   └── StatCard.jsx          ⏳ TODO
│       │
│       ├── Skills/
│       │   ├── index.jsx             ⏳ TODO
│       │   ├── SkillCard.jsx         ⏳ TODO
│       │   └── SkillsFilter.jsx      ⏳ TODO
│       │
│       ├── Projects/
│       │   ├── index.jsx             ⏳ TODO
│       │   ├── ProjectCard.jsx       ⏳ TODO
│       │   └── ProjectsFilter.jsx    ⏳ TODO
│       │
│       ├── Education/
│       │   ├── index.jsx             ⏳ TODO
│       │   └── EducationCard.jsx     ⏳ TODO
│       │
│       ├── Experience/
│       │   ├── index.jsx             ⏳ TODO
│       │   └── ExperienceCard.jsx    ⏳ TODO
│       │
│       ├── Contributions/
│       │   ├── index.jsx             ⏳ TODO
│       │   └── ContributionDay.jsx   ⏳ TODO
│       │
│       ├── Thoughts/
│       │   ├── index.jsx             ⏳ TODO
│       │   └── ThoughtCard.jsx       ⏳ TODO
│       │
│       └── Contact/
│           ├── index.jsx             ⏳ TODO
│           ├── ContactForm.jsx       ⏳ TODO
│           └── ContactInfo.jsx       ⏳ TODO
│
├── hooks/                   # Custom React hooks
│   ├── useGitHubContributions.js   ✅ DONE (already existed)
│   ├── useLenis.js                 ✅ DONE
│   ├── useForm.js                  ✅ DONE
│   ├── useScrollAnimation.js       ✅ DONE
│   └── useTerminal.js              ✅ DONE
│
├── utils/                   # Utility functions and data
│   ├── constants.js         ✅ DONE
│   ├── helpers.js           ✅ DONE
│   ├── skillsData.js        ✅ DONE
│   ├── experienceData.js    ✅ DONE
│   ├── projectsData.js      ✅ DONE (already existed)
│   └── terminalCommands.js  ✅ DONE (already existed)
│
├── config/                  # Configuration files
│   ├── theme.js             ✅ DONE
│   ├── emailjs.js           ✅ DONE
│   └── api.js               ✅ DONE
│
├── styles/                  # Global styles
│   └── animations.css       ✅ DONE
│
├── App.jsx                  ⏳ TODO - Update imports
├── main.jsx                 ⏳ TODO - Import animations.css
└── index.css               ✅ DONE (already has premium styles)
```

## ✅ Completed Work

### 1. Common Components (5 files)
- **Button.jsx**: Reusable button with variants, sizes, loading states, icons
- **Card.jsx**: Glass-morphism card with hover effects
- **Badge.jsx**: Tags/labels with color variants
- **SectionHeader.jsx**: Consistent section headers with animations
- **LoadingSpinner.jsx**: Loading states with customizable sizes

### 2. Custom Hooks (5 files)
- **useGitHubContributions.js**: GitHub API integration (pre-existing)
- **useLenis.js**: Smooth scroll management
- **useForm.js**: Form state and validation
- **useScrollAnimation.js**: Scroll-based animations
- **useTerminal.js**: Terminal command logic

### 3. Utility Files (6 files)
- **constants.js**: All app constants (personal info, nav items, social links, animation variants, etc.)
- **helpers.js**: 11 utility functions (formatDate, debounce, throttle, etc.)
- **skillsData.js**: Skills organized by category
- **experienceData.js**: Work history with helper functions
- **projectsData.js**: Project portfolio data (pre-existing)
- **terminalCommands.js**: Terminal command definitions (pre-existing)

### 4. Config Files (3 files)
- **theme.js**: Theme configuration (colors, typography, spacing, animations)
- **emailjs.js**: EmailJS service configuration
- **api.js**: API endpoints and fetch utilities

### 5. Layout Components (4 files)
- **Navigation.jsx**: Main navbar with mobile menu
- **Footer.jsx**: Portfolio footer
- **ScrollToTop.jsx**: Floating scroll-to-top button
- **BackgroundPattern.jsx**: Premium animated background

### 6. Section Components
**Hero Section** (3 files):
- index.jsx: Main container
- HeroContent.jsx: Text and CTAs
- SocialLinks.jsx: Animated social links

**Terminal Section** (4 files):
- index.jsx: Main container
- TerminalHeader.jsx: Window header
- TerminalOutput.jsx: Command history
- TerminalInput.jsx: Input field

### 7. Styles
- **animations.css**: Custom CSS animations (shimmer, float, fade, slide, etc.)

## 🎨 Design Patterns Used

### 1. Component Composition
```jsx
// Instead of one large Hero component:
<Hero>
  <HeroContent />
  <SocialLinks />
</Hero>
```

### 2. Container/Presentational Pattern
```jsx
// Container handles logic
const Terminal = () => {
  const terminal = useTerminal(); // Logic in hook
  return <TerminalInput terminal={terminal} />; // Presentation only
};
```

### 3. Custom Hooks
```jsx
// Extract complex logic
const useTerminal = () => {
  // Command execution logic
  return { input, handleCommand, history, ... };
};
```

### 4. Prop Spreading
```jsx
// Flexible Button component
<Button variant="primary" size="lg" icon={FiDownload} loading>
  Click Me
</Button>
```

## 📝 Naming Conventions

### Files & Components
- **PascalCase** for components: `Button.jsx`, `HeroContent.jsx`
- **camelCase** for hooks/utils: `useForm.js`, `helpers.js`
- **UPPER_SNAKE_CASE** for constants: `PERSONAL_INFO`, `NAV_ITEMS`

### Variables
- **camelCase** for variables: `activeSection`, `isLoading`
- **PascalCase** for React components: `<Button />`, `<Card />`

## 🔄 Migration Strategy

### Phase 1: Infrastructure (✅ Complete)
1. Create directory structure
2. Create common components
3. Create custom hooks
4. Create utility files
5. Create config files
6. Create layout components
7. Create section component templates

### Phase 2: Section Migration (⏳ In Progress)
For each section (About, Skills, Projects, etc.):

1. **Read existing component**
   ```bash
   # Example: src/components/About.jsx
   ```

2. **Identify sub-components**
   - What can be broken down?
   - What data can be moved to utils?
   - What logic can become a hook?

3. **Create new structure**
   ```
   sections/About/
   ├── index.jsx        # Main container
   └── StatCard.jsx     # Reusable card
   ```

4. **Update imports**
   ```jsx
   // OLD
   import About from './components/About';
   
   // NEW
   import About from './components/sections/About';
   ```

5. **Test the section**

### Phase 3: Final Integration (⏳ Pending)
1. Update `App.jsx` with new imports
2. Import `animations.css` in `main.jsx`
3. Remove old component files
4. Test entire application
5. Verify all features work

## 🚀 Next Steps

### Immediate TODO List

1. **Complete About Section**
   ```jsx
   // sections/About/index.jsx
   // sections/About/StatCard.jsx
   ```

2. **Complete Skills Section**
   ```jsx
   // sections/Skills/index.jsx
   // sections/Skills/SkillCard.jsx
   // sections/Skills/SkillsFilter.jsx
   ```

3. **Complete Projects Section**
   ```jsx
   // sections/Projects/index.jsx
   // sections/Projects/ProjectCard.jsx
   // sections/Projects/ProjectsFilter.jsx
   ```

4. **Complete Education Section**
   ```jsx
   // sections/Education/index.jsx
   // sections/Education/EducationCard.jsx
   ```

5. **Complete Experience Section**
   ```jsx
   // sections/Experience/index.jsx
   // sections/Experience/ExperienceCard.jsx
   ```

6. **Complete Contributions Section**
   ```jsx
   // sections/Contributions/index.jsx
   // sections/Contributions/ContributionDay.jsx
   ```

7. **Complete Thoughts Section**
   ```jsx
   // sections/Thoughts/index.jsx
   // sections/Thoughts/ThoughtCard.jsx
   ```

8. **Complete Contact Section**
   ```jsx
   // sections/Contact/index.jsx
   // sections/Contact/ContactForm.jsx
   // sections/Contact/ContactInfo.jsx
   ```

9. **Update App.jsx**
   ```jsx
   // Import new components
   import Navigation from './components/layout/Navigation';
   import Footer from './components/layout/Footer';
   import ScrollToTop from './components/layout/ScrollToTop';
   import BackgroundPattern from './components/layout/BackgroundPattern';
   
   import Hero from './components/sections/Hero';
   import Terminal from './components/sections/Terminal';
   // ... etc
   ```

10. **Update main.jsx**
    ```jsx
    import './styles/animations.css';
    ```

## 📚 Component Examples

### Example: About Section

```jsx
// sections/About/index.jsx
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../../common/SectionHeader';
import StatCard from './StatCard';

const About = () => {
  const stats = [
    { label: 'Years Experience', value: '2+' },
    { label: 'Projects Completed', value: '15+' },
    { label: 'Technologies', value: '20+' },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container-page">
        <SectionHeader
          title="About Me"
          description="Learn more about my journey"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
```

```jsx
// sections/About/StatCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Card from '../../common/Card';

const StatCard = ({ label, value, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card>
        <div className="text-center">
          <h3 className="text-4xl font-bold text-arch mb-2">{value}</h3>
          <p className="text-zinc-400">{label}</p>
        </div>
      </Card>
    </motion.div>
  );
};

export default StatCard;
```

## 🎯 Best Practices Applied

### 1. Single Responsibility
Each component has ONE clear purpose:
- `Button` = renders button
- `TerminalInput` = handles terminal input
- `StatCard` = displays one statistic

### 2. DRY (Don't Repeat Yourself)
- Common patterns → reusable components
- Shared logic → custom hooks
- Repeated data → utility files

### 3. Separation of Concerns
- **Components**: UI rendering only
- **Hooks**: Business logic
- **Utils**: Data and helpers
- **Config**: Environment settings

### 4. Props Over State
Pass data down, not up. Use hooks for shared state.

### 5. Documentation
Every file has JSDoc comments explaining:
- Purpose
- Parameters
- Return values
- Examples

## 🐛 Common Pitfalls

### 1. Import Paths
```jsx
// ❌ WRONG
import Button from '../Button';

// ✅ CORRECT
import Button from '../../common/Button';
```

### 2. Default vs Named Exports
```jsx
// ❌ WRONG
import { Button } from '../common/Button'; // Button is default export

// ✅ CORRECT
import Button from '../common/Button';
```

### 3. Circular Dependencies
Avoid components importing each other:
```jsx
// ❌ WRONG
// A.jsx imports B.jsx
// B.jsx imports A.jsx

// ✅ CORRECT
// Create a parent component that renders both
```

## 📊 Progress Summary

**Overall Progress: ~40%**

- ✅ Infrastructure: 100%
- ✅ Common Components: 100%
- ✅ Hooks: 100%
- ✅ Utils: 100%
- ✅ Config: 100%
- ✅ Layout: 100%
- ✅ Hero Section: 100%
- ✅ Terminal Section: 100%
- ⏳ About Section: 0%
- ⏳ Skills Section: 0%
- ⏳ Projects Section: 0%
- ⏳ Education Section: 0%
- ⏳ Experience Section: 0%
- ⏳ Contributions Section: 0%
- ⏳ Thoughts Section: 0%
- ⏳ Contact Section: 0%
- ⏳ App Integration: 0%

## 🔗 Useful References

- **Framer Motion Docs**: https://www.framer.com/motion/
- **React Hooks Guide**: https://react.dev/reference/react
- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **Vite Guide**: https://vitejs.dev/guide/

## 📝 Notes

- **Keep old components**: Don't delete until migration is complete
- **Test incrementally**: Test each section after migration
- **Update gradually**: One section at a time
- **Document changes**: Update this guide as you progress

---

**Last Updated**: [Current Session]
**Current Phase**: Section Migration
**Next Milestone**: Complete About Section
