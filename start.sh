#!/bin/bash

# Quiz Game Launcher Script
echo "🧠 Starting Quiz Game..."
echo "=========================="

# Check if live-server is installed
if ! command -v npx &> /dev/null; then
    echo "❌ Node.js/npm not found. Please install Node.js first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check if live-server is available
if ! npx live-server --version &> /dev/null; then
    echo "📦 Installing live-server..."
    npm install -g live-server
fi

echo "🚀 Launching Quiz Game on http://localhost:3000"
echo "   Press Ctrl+C to stop the server"
echo ""

# Start the live server
npx live-server --port=3000 --open=/index.html --watch=.
