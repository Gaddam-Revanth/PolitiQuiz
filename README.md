# PolitiQuiz

A comprehensive political compass quiz that helps users discover their political identity through thoughtful, multi-dimensional analysis.

## Features

- **80 Questions** across 8 political dimensions
- **Flexible Quiz Length** - Choose 20, 40, 60, or all 80 questions
- **8 Analytical Dimensions**:
  - Economic Policy
  - Social Values
  - Authority & Governance
  - Foreign Policy
  - Technology & Innovation
  - Environment & Climate
  - National Identity
  - Justice System
- **20 Ideology Classifications** including Libertarian, Progressive, Conservative, Social Democrat, and more
- **Political Compass Visualization** - See your position on the economic/social axes
- **Balanced Question Selection** - Shorter quizzes maintain dimensional balance

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ or Bun

### Installation

```bash
# Install dependencies
npm install
# or
bun install
```

### Development

```bash
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main quiz application
│   └── globals.css     # Global styles
├── components/
│   ├── ui/             # shadcn/ui components
│   ├── QuizQuestion.tsx
│   └── PoliticalCompass.tsx
├── lib/
│   ├── quiz-data.ts    # Questions, ideologies, scoring logic
│   └── utils.ts        # Utility functions
└── hooks/
    └── use-mobile.tsx  # Mobile detection hook
```

## How It Works

1. **Start the Quiz** - Choose how many questions to answer
2. **Answer Questions** - Rate each statement from Strongly Disagree to Strongly Agree
3. **Get Results** - View your position on the political compass and matched ideology
4. **Learn More** - Discover notable figures who share similar views

## Screenshots

![Screenshot 1](Screenshots/Screenshot1.png)
![Screenshot 2](Screenshots/Screenshot2.png)
![Screenshot 3](Screenshots/Screenshot3.png)
![Screenshot 4](Screenshots/Screenshot4.png)
![Screenshot 5](Screenshots/Screenshot5.png)

## License

MIT
