#!/bin/bash

# GitHub Setup Script for Logistics System
# Run this script from the logistics-system directory

echo "🚀 Setting up GitHub repository..."
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Add all files
echo "📝 Staging files..."
git add .

# Check status
echo ""
echo "📊 Git status:"
git status

echo ""
echo "✅ Files staged successfully!"
echo ""
echo "📋 Next steps:"
echo ""
echo "1. Create a repository on GitHub: https://github.com/new"
echo "   - Name it: logistics-system"
echo "   - Don't initialize with README/gitignore"
echo ""
echo "2. Run these commands (replace YOUR_USERNAME with your GitHub username):"
echo ""
echo "   git commit -m 'Initial commit: Logistics system with map tracking, tasks, shipments, and exceptions'"
echo "   git remote add origin https://github.com/YOUR_USERNAME/logistics-system.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "📖 See DEPLOY_TO_GITHUB.md for detailed instructions"
