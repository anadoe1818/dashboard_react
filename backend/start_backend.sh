#!/bin/bash
# Script to start the FastAPI backend server

echo "=========================================="
echo "Starting Ana Dashboard Backend Server"
echo "=========================================="
echo ""
echo "Server will be available at:"
echo "  - API: http://localhost:8000"
echo "  - Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop the server"
echo "=========================================="
echo ""

cd "$(dirname "$0")"
python3 main.py

