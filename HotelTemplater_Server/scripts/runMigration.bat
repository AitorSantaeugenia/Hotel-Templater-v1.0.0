@echo off
echo Running Booking System Migration...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js and try again
    pause
    exit /b 1
)

REM Check if MongoDB is running
echo Checking MongoDB connection...
node -e "const mongoose = require('mongoose'); mongoose.connect(process.env.REACT_APP_API_URL || 'mongodb://localhost:27017/hotel-templater').then(() => { console.log('MongoDB is running'); process.exit(0); }).catch(() => { console.log('MongoDB is not running'); process.exit(1); })"
if %errorlevel% neq 0 (
    echo Error: MongoDB is not running
    echo Please start MongoDB and try again
    pause
    exit /b 1
)

REM Run the migration script
echo.
echo Starting migration...
node migrateBookingSystem.js

REM Check if migration was successful
if %errorlevel% neq 0 (
    echo.
    echo Migration failed! Check the error messages above.
    pause
    exit /b 1
)

echo.
echo Migration completed successfully!
pause 