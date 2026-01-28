@echo off
REM CLIP Service Startup Script (Windows)
REM This script installs dependencies and runs the CLIP microservice

echo CLIP Service Startup
echo ===================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Python is not installed. Please install Python 3.8 or higher.
    exit /b 1
)

echo Python version:
python --version
echo.

REM Install requirements if not already installed
echo Installing Python dependencies...
pip install -q -r requirements.txt

if errorlevel 1 (
    echo Failed to install dependencies
    exit /b 1
)

echo Dependencies installed successfully
echo.

REM Start the Flask app
echo Starting CLIP service on port 5000...
python app.py
