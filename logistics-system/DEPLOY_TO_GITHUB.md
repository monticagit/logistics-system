# Deploy to GitHub - Step by Step

Follow these steps to push your logistics system to GitHub:

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `logistics-system` (or your preferred name)
3. Choose **Public** or **Private**
4. **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

## Step 2: Initialize Git and Commit (if not done)

If git is not initialized, run these commands in the `logistics-system` directory:

```bash
cd /Users/msawant/Documents/logistics-system

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Logistics system with map tracking, tasks, shipments, and exceptions"
```

## Step 3: Connect to GitHub and Push

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
# Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/logistics-system.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

You'll be prompted for your GitHub username and password/token.

## Step 4: Using Personal Access Token (Recommended)

GitHub no longer accepts passwords. Use a Personal Access Token:

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name (e.g., "Logistics System")
4. Select scopes: `repo` (full control of private repositories)
5. Click "Generate token"
6. **Copy the token immediately** (you won't see it again)
7. When pushing, use the token as your password

## Quick Command Summary

```bash
cd /Users/msawant/Documents/logistics-system
git init
git add .
git commit -m "Initial commit: Logistics system"
git remote add origin https://github.com/YOUR_USERNAME/logistics-system.git
git branch -M main
git push -u origin main
```

## Verify

After pushing, visit:
`https://github.com/YOUR_USERNAME/logistics-system`

You should see all your files there!

## Future Updates

To push future changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

## Troubleshooting

### "Repository not found"
- Check that the repository name matches exactly
- Verify you have access to the repository
- Make sure you're using the correct GitHub username

### "Authentication failed"
- Use a Personal Access Token instead of password
- Make sure the token has `repo` scope

### "Updates were rejected"
- If someone else pushed changes, pull first: `git pull origin main --rebase`
- Or force push (use carefully): `git push -f origin main`
