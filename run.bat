@echo off
echo Starting Solar Light Intensity Predictor...

cd /d "%~dp0"

echo [1/2] Starting FastAPI Backend on port 8000...
start cmd /k "cd backend && uvicorn app.main:app --reload --port 8000"

echo [2/2] Starting React Vite Frontend on port 5173...
start cmd /k "cd frontend && npm run dev -- --force"

echo Applications are starting in separate windows.
echo Dashboard will be available at http://localhost:5173/
echo Backend API docs available at http://localhost:8000/docs
pause
