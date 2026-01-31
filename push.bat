@echo off
echo =========================================
echo   Auto-Deploy via GitHub
echo =========================================
echo.

echo 1. Staging changes...
git add .

echo 2. Committing...
set /p msg="Enter commit message (default: 'Update'): "
if "%msg%"=="" set msg=Update
git commit -m "%msg%"

echo 3. Pushing to GitHub...
git push -u origin main

echo.
echo =========================================
echo   Done! 
echo   Render (Backend) and Vercel (Frontend)
echo   will now auto-deploy.
echo =========================================
pause
