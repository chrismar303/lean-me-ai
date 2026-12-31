# LeanMe AI

**Find food that fits your goals.**

LeanMe AI is a nutrition-focused food discovery application designed to help users find meals that align with their dietary preferences, nutritional goals, and location.

The project aims to help users make informed food choices when dining out by combining structured nutrition data, location-based search, intelligent meal recommendations, and conversational AI.

## Live Demo

[Try LeanMe AI](https://lean-me-ai.vercel.app/)

_Currently running v0.1, an interactive frontend prototype using sample nutrition data. Full-stack integration is under development._

## Application Preview

|                                Homepage                                 |                               Search Results                                |
| :---------------------------------------------------------------------: | :-------------------------------------------------------------------------: |
| <img src="docs/screenshots/homepage.webp" width="280" alt="Homepage" /> | <img src="docs/screenshots/search.webp" width="280" alt="Search results" /> |

## Features

- Quick search for low-calorie, high-protein, and vegetarian meals
- Custom calorie and protein filters
- Nutritional information displayed through reusable meal cards
- Backend-driven meal filtering and sorting
- REST API integration through a dedicated frontend service layer
- Request and response validation using Pydantic
- Environment-based CORS configuration
- Location input for future location-based search
- Input validation and empty-result handling
- Asynchronous meal search with loading, success, and error states
- Request cancellation using AbortController to prevent outdated search results
- Automatic request cleanup when the search component unmounts
- Responsive desktop and mobile layouts
- Keyboard navigation, accessible search status announcements, and reduced-motion support

## Technology Stack

### Frontend

| Technology   | Purpose                        |
| ------------ | ------------------------------ |
| Next.js      | Application framework          |
| React        | Component-based user interface |
| TypeScript   | Static type checking           |
| Tailwind CSS | Styling and responsive design  |
| Lucide React | Interface icons                |
| Fetch API    | HTTP communication             |
| ESLint       | Static code analysis           |

### Backend

| Technology    | Purpose                            |
| ------------- | ---------------------------------- |
| Python        | Backend programming language       |
| FastAPI       | REST API framework                 |
| Pydantic      | Data validation and serialization  |
| Uvicorn       | ASGI server                        |
| python-dotenv | Environment variable configuration |

## Architecture

LeanMe AI uses a full-stack architecture with a component-based frontend and a layered backend. The frontend manages user interactions and application state, while the backend handles data validation and meal search processing.

### Frontend

```text
src/
├── app/
├── components/
├── services/
└── types/
```

- `app/`: Application pages and layouts
- `components/`: Reusable user interface components
- `services/`: Backend API communication
- `types/`: Shared TypeScript types and interfaces

Search state is managed by the parent search component, allowing quick search and custom search to share the same API integration.

The frontend delegates meal filtering and sorting to the backend, which serves as the single source of truth for meal data and search processing.

### Backend

```text
backend/
├── app/
│   ├── data/
│   ├── routers/
│   ├── schemas/
│   ├── services/
│   └── main.py
├── .env.example
└── requirements.txt
```

- `data/`: Temporary sample meal dataset
- `routers/`: REST API endpoints
- `schemas/`: Pydantic request and response models
- `services/`: Meal filtering and sorting logic
- `main.py`: Application initialization and middleware configuration

### Data Flow

```mermaid
flowchart TD
    subgraph Frontend["Frontend — Next.js / TypeScript"]
        A[Quick Search / Custom Search] --> B[MealSearch Component]
        B --> C[Frontend Service Layer]
        B --> G[Search Results]
    end

    subgraph Backend["Backend — FastAPI / Python"]
        D[API Router] --> E[Meal Service]
        E --> F[Sample Meal Data]
        F --> E
        E --> D
    end

    C -->|HTTP POST /meals/search| D
    D -->|JSON Response| C
    C --> B
```

The frontend communicates with the backend using the native Fetch API. Search criteria are serialized into JSON, validated by the backend, and processed before the resulting meals are returned to the frontend.

### Search Lifecycle Management

The frontend uses a TypeScript discriminated union to manage mutually exclusive search states: idle, loading, success, and error.

Each search creates an AbortController to cancel previous requests and prevent outdated responses from overwriting newer results. Outstanding requests are also cancelled when the search component unmounts.

Search status changes are communicated through a persistent ARIA live region, while loading animations respect the user's reduced-motion preferences.

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Loading: Search initiated
    Loading --> Success: Request succeeds
    Loading --> Error: Request fails
    Loading --> Loading: Cancel and restart
    Success --> Loading: New search
    Error --> Loading: Retry
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Python

### Installation

Clone the repository and navigate to the project directory.

```bash
git clone https://github.com/chrismar303/lean-me-ai.git
cd lean-me-ai
```

### Branch

Change to `backend` branch

```bash
git switch backend
```

### Frontend Setup

Install frontend dependencies from the project root:

```bash
npm install
```

Create a `.env.local` file in the project root using `.env.example` as a reference.

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend is available at `http://localhost:3000`.

### Backend Setup

Open a separate terminal from the project root and navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment.

**Windows (PowerShell):**

```powershell
.\.venv\Scripts\Activate.ps1
```

**Windows (Git Bash):**

```bash
source .venv/Scripts/activate
```

**macOS / Linux:**

```bash
source .venv/bin/activate
```

Install backend dependencies:

```bash
python -m pip install -r requirements.txt
```

Create a `.env` file in the backend directory using `.env.example` as a reference.

```env
ALLOWED_ORIGINS=http://localhost:3000
```

Start the backend development server:

```bash
python -m uvicorn app.main:app --reload
```

The backend is available at `http://localhost:8000`.

Both the frontend and backend servers must be running for meal search functionality to work.

### Environment Variables

| Variable              | Location       | Description                                      | Development Value       |
| --------------------- | -------------- | ------------------------------------------------ | ----------------------- |
| `NEXT_PUBLIC_API_URL` | `.env.local`   | Backend API base URL                             | `http://localhost:8000` |
| `ALLOWED_ORIGINS`     | `backend/.env` | Comma-separated list of allowed frontend origins | `http://localhost:3000` |

Environment files are excluded from version control. Example configuration files are provided in the repository.

Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser and must not contain sensitive information.

## API Reference

### Endpoints

| Method | Endpoint        | Description                    |
| ------ | --------------- | ------------------------------ |
| GET    | `/health`       | Check backend availability     |
| POST   | `/meals/search` | Search, filter, and sort meals |

### Interactive API Documentation

FastAPI provides automatically generated API documentation:

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`
- OpenAPI schema: `http://localhost:8000/openapi.json`

### Meal Search

`POST /meals/search`

Example request:

```json
{
  "maxCalories": 400,
  "minProtein": 30,
  "sortBy": "calories-asc"
}
```

Example response:

```json
[
  {
    "id": "1",
    "name": "Grilled Chicken Sandwich",
    "restaurant": "Sample Grill",
    "calories": 390,
    "protein": 35,
    "vegetarian": false
  }
]
```

The backend validates incoming search criteria, applies the requested filters and sorting preferences, and returns matching meals.

Invalid requests return an HTTP `422 Unprocessable Entity` response. Searches with no matching meals return an empty array.

## Code Quality

Run TypeScript validation from the project root:

```bash
npx tsc --noEmit
```

Run ESLint:

```bash
npm run lint
```

## Production Build

Build and start the frontend:

```bash
npm run build
npm run start
```

A running backend and correctly configured environment variables are required for full-stack functionality.

## Development Roadmap

| Version | Milestone                                    | Status      |
| ------- | -------------------------------------------- | ----------- |
| v0.1    | Interactive frontend prototype               | Completed   |
| v0.2    | Backend API and full-stack integration       | In Progress |
| v0.3    | Nutrition database and real restaurant data  | Planned     |
| v0.4    | Location-based restaurant and meal discovery | Planned     |
| v0.5    | Machine learning recommendation engine       | Planned     |
| v0.6    | Conversational AI agent and tool integration | Planned     |
| v1.0    | Deployed MVP with testing and documentation  | Planned     |

## Current Limitations

- Meal and restaurant information is fictional and intended for demonstration purposes.
- Location input does not currently influence search results.
- Meal recommendations use deterministic filtering and sorting rather than machine learning.
- Persistent data storage has not yet been implemented.
- The integrated backend has not yet been deployed to production.
- Full accessibility compliance has not been verified. Color contrast improvements remain under consideration.
- Automated frontend lifecycle and request cancellation tests have not yet been implemented.
- Screen reader announcements have not yet been verified using assistive technology.

## Project Status

LeanMe AI is under active development. The frontend and backend are currently integrated in the local development environment.

Future versions will introduce persistent data storage, verified nutritional data, geospatial search, machine learning recommendations, and AI-powered food discovery.
