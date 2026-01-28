#!/bin/bash
# CLIP Service Startup Script
# This script installs dependencies and runs the CLIP microservice

echo "CLIP Service Startup"
echo "==================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null
then
    echo "Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

echo "Python version: $(python3 --version)"
echo ""

# Install requirements if not already installed
echo "Installing Python dependencies..."
pip install -q -r requirements.txt

if [ $? -ne 0 ]; then
    echo "Failed to install dependencies"
    exit 1
fi

echo "Dependencies installed successfully"
echo ""

# Start the Flask app
echo "Starting CLIP service on port 5000..."
python3 app.py
