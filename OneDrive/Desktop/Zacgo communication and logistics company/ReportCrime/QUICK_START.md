# 🚀 QUICK START - Copy & Paste Commands

## Step 1: Push to GitHub (Copy these commands into PowerShell)

```powershell
# Navigate to your project
cd "c:\Users\DELL\OneDrive\Desktop\Zacgo communication and logistics company\ReportCrime"

# Configure git (one-time setup)
git config user.name "Your Full Name"
git config user.email "your.email@gmail.com"

# Add all files
git add .

# Create first commit
git commit -m "feat: Add media upload functionality for incident reports"

# Rename branch to main
git branch -M main

# Add GitHub repository (REPLACE the URL with YOUR GitHub repo URL)
git remote add origin https://github.com/YOUR_USERNAME/naijaguard.git

# Push to GitHub
git push -u origin main
```

## Step 2: Create GitHub Repository First!

Before running the commands above, you MUST create a repository on GitHub:

1. Go to https://github.com/new
2. Name it: `naijaguard` (or `ReportCrime`)
3. Description: "Crime Reporting Platform with AI Features"
4. Choose: Public or Private
5. **IMPORTANT**: Do NOT check "Initialize this repository with:"
6. Click "Create repository"
7. You'll see a page with your HTTPS URL like:
   ```
   https://github.com/YOUR_USERNAME/naijaguard.git
   ```
8. Copy that URL and use it in the command above

## Step 3: Verify Push was Successful

```powershell
# Check that the remote was added
git remote -v

# Check your commit history
git log --oneline

# Verify files on GitHub (open in browser)
https://github.com/YOUR_USERNAME/naijaguard
```

## Step 4: Deploy to Vercel

1. Open https://vercel.com
2. Click "Sign Up" → Sign in with GitHub
3. Click "New Project"
4. Click "Import Git Repository"
5. Paste: `https://github.com/YOUR_USERNAME/naijaguard`
6. Click "Continue"

### Configure Build Settings

- **Project Name**: naijaguard (auto-filled)
- **Framework Preset**: Vite
- **Root Directory**: ./
- **Build Command**: npm run build
- **Output Directory**: dist

### Add Environment Variable

- **Name**: `VITE_GEMINI_API_KEY`
- **Value**: Your Gemini API key (get from https://makersuite.google.com)

### Deploy

- Click "Deploy"
- Wait 2-3 minutes
- Get live URL: https://naijaguard.vercel.app

## Step 5: Test on Live Site

Visit: https://naijaguard.vercel.app

- Click "Report" tab
- Scroll down to "📸 Media Evidence"
- Test uploading images/videos
- Test removing files
- Test submitting report

## Step 6: Make Future Updates

After making code changes:

```powershell
# View what changed
git status

# Add changes
git add .

# Commit with message
git commit -m "feat: Your feature description"

# Push to GitHub
git push origin main

# Vercel automatically deploys! ✨
```

## Troubleshooting

### Git authentication fails?

- Generate Personal Access Token: https://github.com/settings/tokens/new
- Use it as your password when prompted
- Or setup SSH: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### Build fails on Vercel?

- Check Vercel logs in dashboard
- Ensure all dependencies are in package.json
- Verify VITE_GEMINI_API_KEY is set
- Try: `npm install` locally and test `npm run build`

### Can't find GitHub repo URL?

- Go to your repo: https://github.com/YOUR_USERNAME/naijaguard
- Click green "Code" button
- Copy HTTPS URL
- Use in git remote command

### Permission denied when pushing?

- Delete git credentials: Control Panel → Credential Manager → Windows Credentials
- Delete "git:https://github.com"
- Try pushing again (re-enter credentials)

## Advanced: Force Push (use only if needed)

```powershell
# Force push (overwrites remote)
git push -u origin main --force

# Force push to specific branch
git push origin branch-name --force
```

## Helpful Git Commands

```powershell
# See your current branch
git branch

# See all branches
git branch -a

# See commit history
git log --oneline -10

# See what's different
git diff

# Undo last commit (keep files)
git reset --soft HEAD~1

# Undo last commit (delete changes)
git reset --hard HEAD~1

# See file changes
git status

# View a specific commit
git show commit-hash
```

## Vercel CLI (Optional)

If you prefer command-line deployment:

```powershell
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod

# See deployments
vercel list
```

---

## 📋 Complete Checklist

Before Pushing:

- ✅ Code edited and tested locally
- ✅ npm run build works without errors
- ✅ npm run dev shows app correctly
- ✅ Media upload feature tested

Before GitHub Push:

- ✅ GitHub repo created
- ✅ Git configured locally
- ✅ Repo URL copied correctly
- ✅ All files staged (git add .)

After GitHub Push:

- ✅ Files visible on GitHub.com
- ✅ Commits show in history
- ✅ No push errors

Before Vercel Deploy:

- ✅ GitHub repo created and pushed
- ✅ Vercel account created
- ✅ Environment variables ready
- ✅ VITE_GEMINI_API_KEY available

After Vercel Deploy:

- ✅ Build succeeds
- ✅ Live URL accessible
- ✅ App loads correctly
- ✅ Features working
- ✅ Mobile responsive

---

## 🎉 Success!

When you see this:

```
✓ Build completed
✓ Deployment successful
✓ Visit https://naijaguard.vercel.app
```

You're done! 🚀 Your NaijaGuard app is now live with media upload capability!

---

**Need Help?**

- GitHub Support: https://support.github.com
- Vercel Support: https://vercel.com/support
- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev
