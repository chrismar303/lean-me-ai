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

### Configure environment variables

Create a `.env` file by copying `.env.example`.

Windows (PowerShell):

```powershell
Copy-Item .env.example .env
```

Windows (Command Prompt):

```cmd
copy .env.example .env
```

macOS / Linux:

```bash
cp .env.example .env
```

The following environment variables are supported:

| Variable          | Description                                  | Example                 |
| ----------------- | -------------------------------------------- | ----------------------- |
| `ALLOWED_ORIGINS` | Comma-separated list of allowed CORS origins | `http://localhost:3000` |

The `.env` file is loaded automatically when the application starts.
Existing environment variables take precedence over values in `.env`.

Do not commit the `.env` file to version control.

### Start the development server

```bash
python -m uvicorn app.main:app --reload
```

The API will be available at http://localhost:8000.

## CORS Configuration

The backend uses CORS middleware to support cross-origin requests
from authorized frontend origins.

- Allowed origins are configured through `ALLOWED_ORIGINS`.
- Allowed HTTP methods are `GET` and `POST`.
- The `Content-Type` request header is permitted.
- Credentialed cross-origin requests are disabled.

If `ALLOWED_ORIGINS` is not configured, browsers are not
permitted to access API responses from other origins.

For production deployments, configure `ALLOWED_ORIGINS` with
the deployed frontend origin through the hosting environment.

## API Documentation

- [Swagger UI](http://localhost:8000/docs)
- [ReDoc](http://localhost:8000/redoc)
- [OpenAPI Specification](http://localhost:8000/openapi.json)

## API Endpoints

| Method | Endpoint        | Description                                        |
| ------ | --------------- | -------------------------------------------------- |
| GET    | `/health`       | Check whether the API is running                   |
| POST   | `/meals/search` | Search meals using nutritional and dietary filters |

### Meal Search

`POST /meals/search`

#### Request Body

The endpoint accepts a JSON request body. All fields are optional.
An empty JSON object returns all available meals.

| Field       | Type    | Description                                                  |
| ----------- | ------- | ------------------------------------------------------------ |
| location    | string  | City or ZIP code (reserved for future location-based search) |
| maxCalories | integer | Maximum calories, greater than 0                             |
| minProtein  | integer | Minimum protein in grams, greater than or equal to 0         |
| vegetarian  | boolean | Restrict results to vegetarian meals when true               |
| sortBy      | string  | `calories-asc` or `protein-desc`                             |

Numeric and boolean fields must use their corresponding JSON types.
String representations such as `"400"` and `"true"` are not accepted.
Unknown fields are rejected.

#### Example Request

```json
{
  "maxCalories": 400,
  "minProtein": 32,
  "sortBy": "calories-asc"
}
```

#### Example Response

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

#### Response Codes

| Status Code | Description                          |
| ----------- | ------------------------------------ |
| 200         | Search completed successfully        |
| 422         | Invalid request or search parameters |

An empty array is returned when no meals match the search criteria.

#### Current Limitations

- Search results are based on a sample dataset.
- Location-based filtering is not yet implemented.
- Search results use rule-based filtering and sorting.

## Stop the Development Environment

Press `Ctrl+C` to stop the server.

Deactivate the virtual environment:

```bash
deactivate
```
