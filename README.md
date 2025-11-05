# Business Literacy Game 🎯

An interactive Role-Playing Game (RPG) that teaches business literacy through gamified learning experiences. Players take on the role of a CXO and learn business concepts through real-world scenarios.

## Features

- 🎮 Interactive RPG gameplay
- 📚 Educational content about Series B funding, venture capital, and business strategy
- 🎨 Duolingo-inspired colorful and engaging UI
- 📊 Progress tracking and scoring system
- 💡 Contextual explanations for each concept

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Game Structure

The MVP includes a complete interactive game where users play as the CXO of Scapia and learn about:

- Series B funding rounds
- Venture capital and investment structures
- Strategic fund allocation
- Post-money valuation and ownership dilution
- Team building at scale
- Market signals and implications

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **App Router** - Next.js routing

## Project Structure

```
├── app/
│   ├── game/          # Game page
│   ├── layout.tsx     # Root layout
│   ├── page.tsx       # Home page
│   └── globals.css    # Global styles
├── components/
│   ├── GameScene.tsx  # Main game component
│   └── ProgressBar.tsx # Progress tracking
├── types/
│   └── game.ts        # TypeScript types
└── package.json       # Dependencies
```

## Next Steps

- Add more scenarios and news articles
- Implement user accounts and progress saving
- Add audio feedback (Duolingo-style)
- Create more game modes and difficulty levels
- Add achievements and badges


