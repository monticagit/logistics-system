#!/bin/bash

# Logistics System Setup Script

echo "🚀 Setting up Logistics System..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Setup Backend
echo "📦 Setting up backend..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "Backend dependencies already installed"
fi
cd ..

# Setup Frontend
echo "📦 Setting up frontend..."
cd frontend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "Frontend dependencies already installed"
fi
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "⚠️  Don't forget to:"
echo "   1. Create .env file in backend/ with MAPBOX_ACCESS_TOKEN"
echo "   2. Create .env file in frontend/ with REACT_APP_MAPBOX_TOKEN"
echo ""
echo "📖 See README.md for detailed instructions"
