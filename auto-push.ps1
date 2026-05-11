# Neural Bridge Auto-Push Utility
# Monitors the repository for changes and pushes them automatically.

$interval = 30 # seconds

Write-Host "Neural Bridge Auto-Push started. Monitoring for changes every $interval seconds..." -ForegroundColor Cyan

while ($true) {
    # Check for changes (tracked and untracked)
    $changes = git status --porcelain
    
    if ($changes) {
        $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        Write-Host "Changes detected at $timestamp. Preparing to push..." -ForegroundColor Yellow
        
        git add .
        git commit -m "Auto-commit: $timestamp"
        
        $pushResult = git push origin main 2>&1
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "Successfully pushed changes to GitHub." -ForegroundColor Green
        } else {
            Write-Host "Failed to push changes. Error:" -ForegroundColor Red
            Write-Host $pushResult
        }
    }
    
    Start-Sleep -Seconds $interval
}
