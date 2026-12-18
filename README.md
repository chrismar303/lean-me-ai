# LeanMe AI

**Find food that fits your goals.**

LeanMe AI is a nutrition-focused food discovery application designed to help users find meals that align with their dietary preferences, nutritional goals, and location.

The project aims to help users make informed food choices when dining out by combining structured nutrition data, location-based search, intelligent meal recommendations, and conversational AI.

## Live Demo

[Try LeanMe AI](https://lean-me-ai.vercel.app/)

_Currently an interactive prototype using sample nutrition data._

## Application Preview

|                                Homepage                                 |                               Search Results                                |
| :---------------------------------------------------------------------: | :-------------------------------------------------------------------------: |
| <img src="docs/screenshots/homepage.webp" width="280" alt="Homepage" /> | <img src="docs/screenshots/search.webp" width="280" alt="Search results" /> |

The current version establishes the foundational user interface and meal search functionality using a sample dataset.

## Features

- Quick search for low-calorie, high-protein, and vegetarian meals
- Custom calorie and protein filters
- Nutritional information displayed through reusable meal cards
- Rule-based meal filtering and sorting
- Location input for future location-based search
- Input validation and empty-result handling
- Responsive desktop and mobile layouts
- Keyboard navigation and accessible search result announcements

## Technology Stack

| Technology   | Purpose                        |
| ------------ | ------------------------------ |
| Next.js      | Application framework          |
| React        | Component-based user interface |
| TypeScript   | Static type checking           |
| Tailwind CSS | Styling and responsive design  |
| Lucide React | Interface icons                |
| ESLint       | Static code analysis           |

## Architecture

The current application uses a component-based architecture with centralized search coordination and separate utilities for meal filtering and sorting.

```text
src/
├── app/
├── components/
├── data/
├── types/
└── utils/
```

- `app/`: Application pages and layouts
- `components/`: Reusable user interface components
- `data/`: Temporary sample meal dataset
- `types/`: Shared TypeScript types and interfaces
- `utils/`: Meal filtering and sorting logic

Search state is managed by the parent search component, allowing quick search and custom search to share the same processing logic.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository and navigate to the project directory.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Code Quality

Run TypeScript validation:

```bash
npx tsc --noEmit
```

Run ESLint:

```bash
npm run lint
```

### Production Build

```bash
npm run build
npm run start
```

## Development Roadmap

| Version | Milestone                                    |
| ------- | -------------------------------------------- |
| v0.1    | Interactive frontend prototype               |
| v0.2    | Backend API and full-stack integration       |
| v0.3    | Nutrition database and real restaurant data  |
| v0.4    | Location-based restaurant and meal discovery |
| v0.5    | Machine learning recommendation engine       |
| v0.6    | Conversational AI agent and tool integration |
| v1.0    | Deployed MVP with testing and documentation  |

## Current Limitations

- Meal and restaurant information is fictional and intended for demonstration purposes.
- Location input does not currently influence search results.
- Meal recommendations use deterministic filtering and sorting rather than machine learning.
- Search processing currently occurs on the client.
- Backend services and persistent data storage have not yet been implemented.
- Full accessibility compliance has not been verified. Color contrast improvements remain under consideration.

## Project Status

LeanMe AI is under active development. Future versions will introduce backend services, verified nutritional data, geospatial search, machine learning recommendations, and AI-powered food discovery.
