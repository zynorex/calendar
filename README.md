# 🗓️ Interactive Wall Calendar

A stunning, interactive wall calendar component built with **Next.js 16**, inspired by physical wall calendar aesthetics. Features day range selection, integrated notes with localStorage persistence, seasonal hero images with page-flip animations, and a fully responsive design.

![Wall Calendar Preview](/public/hero-spring.png)

## ✨ Features

### Core
- **Wall Calendar Aesthetic** — Hero images with calendar binding holes, gradient overlays, and month/year badge
- **Day Range Selector** — Click to set start date, click again for end date with live hover preview
- **Integrated Notes** — Context-aware notes (per month or per date range) with localStorage persistence
- **Fully Responsive** — Side-by-side layout on desktop, stacked on mobile

### Creative Extras
- **Page Flip Animation** — 3D CSS flip when switching between months
- **Seasonal Hero Images** — Different images for Spring, Summer, Autumn, Winter
- **Season Indicators** — 🌸 Spring / ☀️ Summer / 🍂 Autumn / ❄️ Winter badges
- **Holiday Markers** — Pink dots on holidays (US & Indian)
- **Today Pulse** — Animated pulse ring around today's date
- **Keyboard Navigation** — Arrow keys for month navigation, Escape to clear selection
- **Auto-save** — Notes automatically save on blur
- **Dark Theme** — Premium dark UI with ambient gradient backgrounds

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd calendar

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** | React framework with App Router |
| **React 19** | UI library with hooks |
| **CSS Modules** | Scoped, component-level styling |
| **Vanilla CSS** | Custom design system with CSS custom properties |
| **localStorage** | Client-side data persistence for notes |

## 📁 Architecture

```
src/
├── app/
│   ├── globals.css          # Design system + animations
│   ├── layout.js            # Root layout with SEO metadata
│   └── page.js              # Home page
├── components/
│   ├── WallCalendar.js      # Main orchestrator component
│   ├── CalendarHeader.js    # Navigation & month display
│   ├── HeroImage.js         # Seasonal hero with flip animation
│   ├── CalendarGrid.js      # Date grid with range selection
│   ├── SelectionInfo.js     # Selected range display bar
│   └── NotesPanel.js        # Context-aware notes editor
├── hooks/
│   └── useLocalStorage.js   # localStorage persistence hook
└── utils/
    └── calendarHelpers.js   # Date utilities & theme data
```

## 🎨 Design Decisions

- **CSS Modules** over Tailwind for maximum control and zero-dependency styling
- **Dark theme** with ambient radial gradients for a premium feel
- **Inter + JetBrains Mono** fonts for a modern, technical aesthetic
- **CSS custom properties** for a consistent, maintainable design system
- **Component decomposition** — each visual section is its own component with co-located styles

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| `> 1024px` | Calendar + Notes side-by-side (340px notes) |
| `768px - 1024px` | Calendar + Notes side-by-side (280px notes) |
| `< 768px` | Stacked layout (calendar on top, notes below) |
| `< 480px` | Compact mobile with smaller fonts |

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `←` | Previous month |
| `→` | Next month |
| `Esc` | Clear selection |

## 📄 License

MIT
