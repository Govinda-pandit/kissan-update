#!/bin/bash

# Kisan Update - Automated Setup Script
# This script automatically installs dependencies and sets up the project

echo "🌾 Welcome to Kisan Update Setup!"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed."
    echo "Please install Node.js from: https://nodejs.org/"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    echo "Please install npm (comes with Node.js)"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
echo "This may take a few minutes..."
echo ""

npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "=================================="
    echo "🎉 Setup Complete!"
    echo "=================================="
    echo ""
    echo "To start the development server, run:"
    echo "  npm start"
    echo ""
    echo "Login credentials:"
    echo "  Email: farmer@kisan"
    echo "  Password: Kisan@123"
    echo ""
    echo "Project will open at: http://localhost:3000"
    echo ""
else
    echo ""
    echo "❌ Installation failed. Please try again or check your internet connection."
    exit 1
fi
