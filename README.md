# Survey Visualizer

A web app for uploading survey Excel files, inspecting detected column types, and visualizing data per column — frequency bar charts or distribution statistics tables.

## Tech Stack

- **Backend:** Python · FastAPI · pandas · openpyxl
- **Frontend:** TypeScript · React 18 · Vite · Recharts · Tailwind CSS

---

## Prerequisites

| Tool | Version | Notes |
|------|---------|-------|
| Python | ≥ 3.11 | |
| [uv](https://docs.astral.sh/uv/) | latest | Python package manager |
| Node.js | ≥ 18 | Use `nvm use 20` if you have nvm |
| npm | ≥ 8 | Bundled with Node |

---

## Installation

### 1. Clone / navigate to the project

```bash
cd survey-visualizer
```

### 2. Backend

```bash
cd backend
uv sync
```

This creates a `.venv` virtual environment and installs all Python dependencies.

### 3. Frontend

```bash
cd frontend
npm install
```

---

## Running in Development

Open **two terminals** from the project root.

### Terminal 1 — Backend

```bash
cd backend
uv run uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.
Interactive docs: `http://localhost:8000/docs`

### Terminal 2 — Frontend

```bash
cd frontend
npm run dev
```

The app will be available at `http://localhost:5173`.

> The Vite dev server proxies all `/api` requests to `http://localhost:8000`, so no CORS issues during development.

---

## Usage

1. Open `http://localhost:5173` in your browser.
2. Drag and drop an `.xlsx` or `.xls` file onto the drop zone, or click it to browse.
3. The app parses the file and displays one card per column showing:
   - Column name and detected type (`numeric` or `categorical`)
   - Missing value count
4. Use the dropdown on each card to choose a visualization:
   - **Frequencies** — bar chart + value/count/percent table (available for all columns)
   - **Distribution** — min/Q1/median/Q3/max/mean/std table (numeric columns only)
5. Upload a new file at any time — the column grid resets automatically.

### Column Type Detection

| Condition | Detected as |
|-----------|-------------|
| Non-numeric dtype | `categorical` |
| Numeric, ≤ 10 unique values | `categorical` (catches Likert scales) |
| Numeric, unique values < 5% of total | `categorical` (low-cardinality) |
| Otherwise | `numeric` |

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/survey/upload` | Upload an Excel file; returns `session_id` and column metadata |
| `GET` | `/api/survey/frequencies?session_id=&column=` | Frequency counts and percentages for a column |
| `GET` | `/api/survey/distribution?session_id=&column=` | Descriptive statistics for a numeric column |

Session data is cached in memory for **30 minutes** after upload.

---

## Project Structure

```
survey-visualizer/
├── backend/
│   ├── pyproject.toml
│   └── app/
│       ├── main.py              # FastAPI app + CORS
│       ├── core/config.py       # Settings
│       ├── models/schemas.py    # Pydantic v2 models
│       ├── routers/survey.py    # API routes
│       └── services/
│           ├── excel_parser.py  # Parsing, type detection, session cache
│           └── stats.py         # Frequency + distribution computations
│
└── frontend/
    ├── package.json
    ├── vite.config.ts           # Dev proxy: /api → localhost:8000
    └── src/
        ├── api/surveyApi.ts     # Typed fetch wrappers
        ├── context/             # useReducer state management
        ├── components/
        │   ├── upload/          # DropZone, UploadStatus
        │   ├── columns/         # ColumnGrid, ColumnCard, VizSelector
        │   └── visualizations/  # FrequencyChart, FrequencyTable, DistributionTable
        └── types/survey.ts      # TypeScript interfaces
```

---

## Production Build

```bash
# Build the frontend
cd frontend
npm run build          # output in frontend/dist/

# Serve the backend (no --reload in production)
cd backend
uv run uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Serve the `frontend/dist/` directory with any static file server (nginx, Caddy, etc.) and point the backend URL in your reverse proxy.
