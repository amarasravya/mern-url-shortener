Write-Host "🚀 Starting URL Shortener MERN Stack Application..." -ForegroundColor Green
Write-Host ""

# Check if MongoDB is running locally
try {
    $mongoProcess = Get-Process -Name "mongod" -ErrorAction SilentlyContinue
    if ($mongoProcess) {
        Write-Host "✅ MongoDB is running locally" -ForegroundColor Green
    } else {
        Write-Host "⚠️  MongoDB is not running locally" -ForegroundColor Yellow
        Write-Host "   You can:" -ForegroundColor Cyan
        Write-Host "   1. Install MongoDB Community Server from mongodb.com" -ForegroundColor White
        Write-Host "   2. Use MongoDB Atlas (cloud service) - update config.js with your connection string" -ForegroundColor White
        Write-Host "   3. Start MongoDB service if already installed" -ForegroundColor White
        Write-Host ""
    }
} catch {
    Write-Host "ℹ️  Could not check MongoDB status" -ForegroundColor Blue
}

Write-Host "🌐 Starting server on port 5000..." -ForegroundColor Cyan
Write-Host "📱 Open http://localhost:5000 in your browser" -ForegroundColor White
Write-Host ""

try {
    npm start
} catch {
    Write-Host "❌ Error starting the application" -ForegroundColor Red
    Write-Host "   Make sure you have run 'npm install' first" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
