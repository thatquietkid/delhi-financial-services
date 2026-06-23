# Delhi Financial Services — Frontend

A premium, modern marketing website for **Delhi Financial Services (DFS)** — built with React + Vite.

## Tech Stack

- **Framework:** React 18 (with Vite)
- **Styling:** Vanilla CSS Modules
- **Fonts:** Inter (sans-serif) · Lora (serif) via Google Fonts
- **Animations:** Intersection Observer API (custom `useReveal` hook)

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/        # All UI sections & shared components
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Marquee.jsx
│   ├── Services.jsx
│   ├── WhyUs.jsx
│   ├── Process.jsx
│   ├── Contact.jsx
│   ├── CTA.jsx
│   └── Footer.jsx
├── hooks/
│   └── useReveal.js   # Scroll-reveal Intersection Observer hook
├── App.jsx
├── main.jsx
└── index.css          # Global design tokens & utility classes
public/
└── why_us_meeting.png # Why Us section image
```

## Design System

All design tokens (colours, typography, spacing, shadows) are defined as CSS custom properties in `src/index.css`.

| Token | Value |
|---|---|
| Primary | `#00081e` (Navy) |
| Gold Accent | `#C5A059` |
| Font Serif | Lora |
| Font Sans | Inter |

## License

© Delhi Financial Services. All rights reserved.
