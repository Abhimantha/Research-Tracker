@echo off
echo ========================================
echo Research Tracker Frontend Setup
echo ========================================
echo.

echo [1/3] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
)
node --version
echo Node.js found!
echo.

echo [2/3] Installing dependencies...
echo This may take a few minutes...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)
echo.
echo Dependencies installed successfully!
echo.

echo [3/3] Setup complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo 1. Ensure backend is running on http://localhost:8080
echo 2. Run: npm run dev
echo 3. Open: http://localhost:3000
echo 4. Login or Signup to get started!
echo.
echo For detailed instructions, see QUICKSTART.md
echo ========================================
echo.
pause
