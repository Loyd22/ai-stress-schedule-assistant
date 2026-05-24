# AI Stress-Aware Schedule Assistant

This project is a full-stack schedule analysis app. The React frontend lets a user upload a schedule image, and the FastAPI backend uses OCR plus OpenAI to extract the schedule, check stress level, and return an AI explanation.

## Tech Stack

- Backend: Python, FastAPI, EasyOCR, OpenAI
- Frontend: React, TypeScript, Vite, Tailwind CSS

## Prerequisites

Install these before running the project:

- Python 3.11 or newer
- Node.js 20 or newer
- npm
- An OpenAI API key

## Project Structure

```text
ai-stress-schedule-assistant/
  backend/
    app/
      main.py
    requirements.txt
  frontend/
    src/
    package.json
  README.md
```

## 1. Clone the Repository

```bash
git clone <repository-url>
cd ai-stress-schedule-assistant
```

## 2. Set Up the Backend

Open a terminal in the project root, then run:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

On Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

On macOS or Linux:

```bash
source venv/bin/activate
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Create a backend environment file:

```bash
cp .env.example .env
```

If `.env.example` does not exist yet, create `backend/.env` manually:

```env
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4.1-mini
FRONTEND_URL=http://localhost:5173
```

Run the backend server:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend should now be available at:

```text
http://localhost:8000
```

API docs are available at:

```text
http://localhost:8000/docs
```

Note: EasyOCR may download OCR model files the first time the backend processes an image.

## 3. Set Up the Frontend

Open a second terminal in the project root, then run:

```bash
cd frontend
npm install
```

Create a frontend environment file:

```bash
cp .env.example .env
```

Then set `frontend/.env` to:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Run the frontend development server:

```bash
npm run dev
```

The frontend should now be available at:

```text
http://localhost:5173
```

## 4. How to Use the App

1. Start the backend server on `http://localhost:8000`.
2. Start the frontend server on `http://localhost:5173`.
3. Open the frontend in your browser.
4. Upload a clear image of a schedule.
5. Review the extracted schedule, stress result, and AI explanation.

## Useful Commands

Backend:

```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Frontend:

```bash
cd frontend
npm run dev
```

Build the frontend:

```bash
cd frontend
npm run build
```

Preview the production frontend build:

```bash
cd frontend
npm run preview
```

## Environment Variables

Backend `backend/.env`:

| Variable | Description | Example |
| --- | --- | --- |
| `OPENAI_API_KEY` | OpenAI API key used by the backend | `sk-...` |
| `OPENAI_MODEL` | OpenAI model used for schedule structuring and explanations | `gpt-4.1-mini` |
| `FRONTEND_URL` | Frontend URL allowed by backend CORS | `http://localhost:5173` |

Frontend `frontend/.env`:

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL of the FastAPI backend | `http://localhost:8000` |

## Troubleshooting

If the frontend cannot connect to the backend, check that:

- The backend is running on `http://localhost:8000`.
- `frontend/.env` has `VITE_API_BASE_URL=http://localhost:8000`.
- `backend/.env` has `FRONTEND_URL=http://localhost:5173`.
- You restarted the frontend after changing `frontend/.env`.

If OCR is slow on first use, wait for EasyOCR to finish downloading its model files.

If OpenAI requests fail, check that `OPENAI_API_KEY` is set correctly in `backend/.env`.

## Security Notes

Do not commit `.env` files or real API keys to Git. Use `.env.example` files for placeholders only.
