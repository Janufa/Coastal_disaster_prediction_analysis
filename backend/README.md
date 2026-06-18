# Backend Service

This backend provides two HTTP endpoints for the Climate Prediction App:

- `GET /api/news` — returns a list of climate-related news articles.
- `POST /api/predict` — accepts weather and location data and returns a risk prediction.

## Setup

1. Activate the Python environment:

   ```powershell
   & "c:\Users\januf\OneDrive\Desktop\finalyr\Climate Prediction App\.venv\Scripts\Activate.ps1"
   ```

2. Install dependencies:

   ```powershell
   pip install -r backend/requirements.txt
   ```

3. Run the development server:

   ```powershell
   uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
   ```

## API Endpoints

- `http://127.0.0.1:8002/api/news`
- `http://127.0.0.1:8002/api/predict`

The frontend expects the backend to run on port `8000`.
