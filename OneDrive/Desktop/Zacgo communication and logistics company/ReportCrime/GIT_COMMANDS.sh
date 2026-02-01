#!/bin/bash
# Git Commands for NaijaGuard Media Upload Feature

# ===== INITIAL SETUP (Run these commands ONCE) =====

# 1. Configure your GitHub credentials (one-time)
git config --global user.name "Your Name"
git config --global user.email "your.email@gmail.com"

# 2. Generate a Personal Access Token on GitHub:
# - Go to https://github.com/settings/tokens
# - Click "Generate new token (classic)"
# - Select scopes: repo, gist, read:user
# - Copy the token and save it somewhere safe

# ===== CREATE GITHUB REPOSITORY =====

# 3. On GitHub.com:
# - Click "+" → "New repository"
# - Name: naijaguard (or ReportCrime)
# - Description: "Crime Reporting Platform with AI Features"
# - Choose Public/Private
# - DO NOT initialize with files
# - Click "Create repository"
# - Copy the HTTPS URL from the Quick Setup section

# ===== PUSH TO GITHUB (Use the URL from your repo) =====

# 4. In PowerShell/Terminal, navigate to project:
cd "c:\Users\DELL\OneDrive\Desktop\Zacgo communication and logistics company\ReportCrime"

# 5. Initialize git (if not already done)
git init

# 6. Configure local credentials
git config user.name "Your Name"
git config user.email "your.email@gmail.com"

# 7. Add all files
git add .

# 8. First commit
git commit -m "feat: Initial commit - NaijaGuard with media upload feature"

# 9. Rename branch to main
git branch -M main

# 10. Add GitHub remote (REPLACE with your GitHub repo URL)
git remote add origin https://github.com/YOUR_USERNAME/naijaguard.git

# 11. Push to GitHub
git push -u origin main

# ===== FOR FUTURE UPDATES =====

# After making changes, run these commands:

# 1. Check what changed
git status

# 2. Add files
git add .

# 3. Commit with descriptive message
git commit -m "feat: Your feature description"

# 4. Push to GitHub
git push origin main

# Vercel will automatically deploy! ✨

# ===== HELPFUL COMMANDS =====

# View commit history
git log --oneline

# Check remote URL
git remote -v

# Undo last commit (keep files)
git reset --soft HEAD~1

# Force push (use with caution!)
git push -u origin main --force

# ===== VERCEL DEPLOYMENT =====

# 1. Go to https://vercel.com
# 2. Sign up with GitHub
# 3. Click "New Project"
# 4. Import your naijaguard repository
# 5. Configure:
#    - Framework: Vite
#    - Build Command: npm run build
#    - Output Directory: dist
# 6. Add Environment Variables:
#    - VITE_GEMINI_API_KEY = your_api_key
# 7. Click Deploy
# 8. Done! Your app will auto-deploy on every git push

# Live URL will be: https://naijaguard.vercel.app (or custom domain)
