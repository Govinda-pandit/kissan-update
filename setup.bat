@echo off
REM Kisan Update - Automated Setup Script for Windows
REM This script automatically installs dependencies and sets up the project

echo.
echo 🌾 Welcome to Kisan Update Setup!
echo ==================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo ❌ Node.js is not installed.
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

REM Check if npm is installed
where npm >nul 2>nul
if errorlevel 1 (
    echo ❌ npm is not installed.
    echo Please install npm (comes with Node.js)
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✅ Node.js version: %NODE_VERSION%
echo ✅ npm version: %NPM_VERSION%
echo.

REM Install dependencies
echo 📦 Installing dependencies...
echo This may take a few minutes...
echo.

call npm install

if errorlevel 1 (
    echo.
    echo ❌ Installation failed. Please try again or check your internet connection.
    pause
    exit /b 1
)

echo.
echo ✅ Dependencies installed successfully!
echo.
echo ==================================
echo 🎉 Setup Complete!
echo ==================================
echo.
echo To start the development server, run:
echo   npm start
echo.
echo Login credentials:
echo   Email: farmer@kisan
echo   Password: Kisan@123
echo.
echo Project will open at: http://localhost:3000
echo.
pause
