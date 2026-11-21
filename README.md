# Siddharth Jain — Front-End Developer Portfolio 🚀

A modern, responsive, optimized, and maintainable portfolio website built with **React.js**, **Tailwind CSS**, and **GSAP (GreenSock)** animations.

---

## 🌟 Key Features

- **Initial Theme (Deep Blue & Purple Combination)**:
  - Default initial aesthetic is a rich midnight indigo & neon purple cyber theme (`#070914`, `#0c1129`, `#12183a`) with glowing borders, ambient gradient mesh, and high-contrast typography.
- **Theme Switcher**:
  - One-click navbar button to toggle seamlessly between the **Deep Blue & Purple (Initial Theme)** and **Crisp Light Theme**, with adaptive text and background colors.
  - Also includes an interactive theme picker dropdown supporting:
    1. 🌌 **Deep Blue & Purple** (Default / Initial)
    2. ☀️ **Crisp Light Mode**
    3. 🌙 **Obsidian Dark Mode**
- **Smooth GSAP Motion & Micro-interactions**:
  - Entrance timelines, scroll-triggered reveals, ambient floating glow orbs, and interactive card hovers.
- **Responsive & Accessible**:
  - Designed mobile-first for smartphones, tablets, laptops, and ultra-wide desktop monitors.
- **Interactive Code Terminal**:
  - Hero section live developer object with syntax highlighting and copy-to-clipboard functionality.
- **Project Deep-Dive & Path Management**:
  - Dedicated modals for all projects detailing architecture, stack, and deliverables.
  - Configurable project path / repository link input that persists in localStorage, plus direct WhatsApp & Email request buttons.
- **Interactive Contact Form**:
  - Direct 1-click copy for email (`jainsiddharth77423758@gmail.com`) and phone (`+91 8209755480`), instant WhatsApp link, and celebratory confetti burst upon form submission.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/) + Custom CSS Variables & Glassmorphism
- **Animations**: [GSAP (GreenSock)](https://greensock.com/gsap/) + ScrollTrigger + @gsap/react
- **Icons**: [Lucide React](https://lucide.dev/)
- **Micro-effects**: [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)
- **Typography**: Plus Jakarta Sans & Outfit (Google Fonts)

---

## 📁 Project Structure

```
d:/Ai Portfolio/
├── index.html                   # HTML entry point with Google Fonts & Meta tags
├── package.json                 # Dependencies and npm scripts
├── tailwind.config.js           # Custom theme colors, glows, and extensions
├── postcss.config.js            # PostCSS configuration
├── vite.config.js               # Vite config (port 3000)
├── src/
│   ├── main.jsx                 # React root render
│   ├── App.jsx                  # Main app wrapper with ThemeProvider
│   ├── context/
│   │   └── ThemeContext.jsx     # Theme provider (Deep Blue/Purple default, Light, Dark)
│   ├── data/
│   │   └── portfolioData.js     # Siddharth's profile, skills, education, projects data
│   ├── styles/
│   │   └── index.css            # Custom CSS variables, glassmorphism, & theme utilities
│   └── components/
│       ├── Navbar.jsx           # Sticky glassmorphism header & mobile drawer
│       ├── ThemeToggle.jsx      # Quick toggle & dropdown selector
│       ├── BackgroundEffects.jsx# GSAP ambient floating glow orbs
│       ├── Hero.jsx             # Intro headline, status pill, & code terminal
│       ├── About.jsx            # BCA story, background, and strengths
│       ├── Skills.jsx           # Filterable technical capabilities & GSAP spotlight
│       ├── Projects.jsx         # Project showcase cards & category filters
│       ├── ProjectModal.jsx     # Detailed project drawer with path configuration
│       ├── Education.jsx        # BCA (MIT Kota/RTU) & Digital MyClass timelines
│       ├── Contact.jsx          # Direct info, WhatsApp link, & confetti form
│       └── Footer.jsx           # Brand info, quick links, & scroll-to-top
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000` (or the port shown in terminal).

### 3. Build for Production
```bash
npm run build
```
Creates an optimized, production-ready bundle in the `dist/` directory.

### 4. Preview the Production Build
```bash
npm run preview
```

---

## 👤 Developer Profile

- **Name**: Siddharth Jain
- **Role**: Front-End Developer | Junior Web Developer
- **Location**: Kota, Rajasthan
- **Phone**: +91 8209755480
- **Email**: jainsiddharth77423758@gmail.com
- **Education**: Bachelor of Computer Applications (BCA) - MIT Kota (Affiliated with RTU), 2nd Year (Sem III)
