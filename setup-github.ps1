#!/usr/bin/env pwsh
<#
.SYNOPSIS
Malik Curated Watches - GitHub Push Setup Script
.DESCRIPTION
Automates Git initialization and GitHub push for the project
#>

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Malik Watches - GitHub Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan

# Check if Git is installed
Write-Host "`n[1/5] Checking Git installation..." -ForegroundColor Yellow

try {
    $gitVersion = & git --version
    Write-Host "✓ Git found: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git is not installed!" -ForegroundColor Red
    Write-Host "`nPlease install Git from: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "Then run this script again." -ForegroundColor Yellow
    Exit 1
}

# Configure Git (skip if already configured)
Write-Host "`n[2/5] Configuring Git..." -ForegroundColor Yellow
Write-Host "What is your GitHub username?" -ForegroundColor Cyan
$gitName = Read-Host "Enter your name (or GitHub username)"

Write-Host "What is your GitHub email?" -ForegroundColor Cyan
$gitEmail = Read-Host "Enter your email"

git config --global user.name "$gitName"
git config --global user.email "$gitEmail"
Write-Host "✓ Git configured" -ForegroundColor Green

# Initialize repository
Write-Host "`n[3/5] Initializing Git repository..." -ForegroundColor Yellow

if (Test-Path .git) {
    Write-Host "⚠ Git repository already exists" -ForegroundColor Yellow
} else {
    git init
    Write-Host "✓ Git repository initialized" -ForegroundColor Green
}

# Add files and commit
Write-Host "`n[4/5] Adding files and committing..." -ForegroundColor Yellow
git add .
git commit -m "Initial commit: Malik Curated Watches - Full stack luxury watch store with React frontend and Express backend"
Write-Host "✓ Files committed" -ForegroundColor Green

# Setup GitHub
Write-Host "`n[5/5] GitHub Remote Setup..." -ForegroundColor Yellow
Write-Host "`nEnter your GitHub repository URL (without .git)" -ForegroundColor Cyan
Write-Host "Example: https://github.com/username/malik-watches" -ForegroundColor Gray
$repoUrl = Read-Host "Repository URL"

# Add .git suffix if not present
if (!$repoUrl.EndsWith('.git')) {
    $repoUrl = "$repoUrl.git"
}

git remote add origin $repoUrl
Write-Host "✓ Remote added: $repoUrl" -ForegroundColor Green

# Push to GitHub
Write-Host "`nPushing to GitHub..." -ForegroundColor Yellow
git branch -M main
git push -u origin main

Write-Host "`n================================" -ForegroundColor Green
Write-Host "✓ Successfully pushed to GitHub!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host "`nYour repository: $repoUrl" -ForegroundColor Cyan
