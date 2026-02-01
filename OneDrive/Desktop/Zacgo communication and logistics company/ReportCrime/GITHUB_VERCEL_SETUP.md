# 🚀 Quick GitHub & Vercel Setup Guide

## Step 1: Initialize & Push to GitHub

### 1.1 Create a GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **"New repository"**
3. Name it: `naijaguard` or `ReportCrime`
4. Add description: "Crime Reporting Platform with AI Features"
5. Choose Public/Private
6. **Do NOT** initialize with README, .gitignore, or license
7. Click **"Create repository"**

### 1.2 Push Your Code

```powershell
# Navigate to your project
cd "c:\Users\DELL\OneDrive\Desktop\Zacgo communication and logistics company\ReportCrime"

# Initialize git (if not done)
git init

# Configure git
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Add all files
git add .

# First commit
git commit -m "feat: Initial commit - NaijaGuard with media upload feature"

# Rename branch to main
git branch -M main

# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/naijaguard.git

# Push to GitHub
git push -u origin main
```

## Step 2: Deploy to Vercel

### 2.1 Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** (use GitHub account)
3. After login, click **"New Project"**
4. Select **"Import Git Repository"**
5. Paste your GitHub repo URL
6. Click **"Continue"**

### 2.2 Configure Project Settings

1. **Project Name**: `naijaguard` (auto-filled from repo)
2. **Framework Preset**: Select `Vite`
3. **Root Directory**: `./` (default - correct)
4. **Build Command**: Should auto-detect `npm run build`
5. **Output Directory**: Should be `dist`

### 2.3 Add Environment Variables

1. Scroll to **"Environment Variables"**
2. Add variable:
   - **Name**: `VITE_GEMINI_API_KEY`
   - **Value**: Your Gemini API key from [makersuite.google.com](https://makersuite.google.com)
3. Click **"Add"**

### 2.4 Deploy

1. Click **"Deploy"**
2. Wait for build to complete (2-3 minutes)
3. Get your live URL: `https://naijaguard.vercel.app`

## Step 3: Update Code in Future

### Push Updates to GitHub & Auto-Deploy to Vercel

```powershell
# Make your changes to files...

# Stage changes
git add .

# Commit
git commit -m "feat: Your feature description"

# Push to GitHub
git push origin main

# Vercel automatically deploys! ✨
```

## Step 4: Verify Deployment

1. Visit your Vercel URL in browser
2. Check that:
   - ✅ All UI loads correctly
   - ✅ Report tab shows media upload section
   - ✅ Media files can be selected
   - ✅ Files display with size and removal button

## Troubleshooting

### Build Fails on Vercel?

- Check logs in Vercel dashboard
- Ensure all dependencies in `package.json`
- Verify `VITE_GEMINI_API_KEY` is set

### Push Fails to GitHub?

```powershell
# Force push (only if needed)
git push -u origin main --force
```

### Git Authentication Error?

1. Generate personal access token on GitHub
2. Use token as password when prompted
3. Or configure SSH key for GitHub

## Useful Commands

```powershell
# Check git status
git status

# View commit history
git log --oneline

# Check remote
git remote -v

# Undo last commit (keep files)
git reset --soft HEAD~1

# Delete a local branch
git branch -d branch-name
```

---

✨ **You're all set!** Your NaijaGuard app is now live on Vercel!
