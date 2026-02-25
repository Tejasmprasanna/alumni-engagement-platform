# Startup script for Alumni Engagement & Networking Platform

# Start Backend
Write-Host "Starting Backend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit -Command 'cd server; npm start'"

# Start Frontend
Write-Host "Starting Frontend Dev Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit -Command 'cd client; npm run dev'"

Write-Host "Application is starting! Backend on http://localhost:5000, Frontend on http://localhost:5173" -ForegroundColor Cyan
