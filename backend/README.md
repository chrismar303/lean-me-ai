# LeanMe AI Backend

The Python backend for LeanMe AI, built with FastAPI.

## Requirements

- Python 3.14

## Local Development Setup

Navigate to the backend directory:

```bash
cd backend
```

### Create a virtual environment

Windows:

```powershell
py -3.14 -m venv .venv
```

macOS / Linux:

```bash
python3.14 -m venv .venv
```

### Activate the virtual environment

Windows (PowerShell):

```powershell
.\.venv\Scripts\Activate.ps1
```

Windows (Command Prompt):

```cmd
.venv\Scripts\activate.bat
```

macOS / Linux:

```bash
source .venv/bin/activate
```

### Install dependencies

```bash
python -m pip install -r requirements.txt
```

### Start the development server

```bash
python -m uvicorn app.main:app --reload
```

The API will be available at http://localhost:8000.

## API Documentation

- [Swagger UI](http://localhost:8000/docs)
- [ReDoc](http://localhost:8000/redoc)
- [OpenAPI Specification](http://localhost:8000/openapi.json)

## API Endpoints

| Method | Endpoint  | Description                      |
| ------ | --------- | -------------------------------- |
| GET    | `/health` | Check whether the API is running |

## Stop the Development Environment

Press `Ctrl+C` to stop the server.

Deactivate the virtual environment:

```bash
deactivate
```
