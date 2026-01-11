# Quick Start Guide

## 1. Install Dependencies

Run the setup script:
```bash
./setup.sh
```

Or manually:
```bash
# Backend
cd backend && npm install && cd ..

# Frontend
cd frontend && npm install && cd ..
```

## 2. Get Mapbox Token

1. Go to https://account.mapbox.com/access-tokens/
2. Sign up for a free account (if you don't have one)
3. Copy your default public token

## 3. Configure Environment Variables

### Backend
Create `backend/.env`:
```
PORT=5000
MAPBOX_ACCESS_TOKEN=pk.your_token_here
```

### Frontend
Create `frontend/.env`:
```
REACT_APP_MAPBOX_TOKEN=pk.your_token_here
```

## 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## 5. Open in Browser

Navigate to http://localhost:3000

## GitHub Setup (Optional)

If you want to push to GitHub:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Logistics system"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/logistics-system.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Troubleshooting

### Map not showing?
- Make sure you've added the Mapbox token to both `.env` files
- Check that the token is valid in your Mapbox account

### Backend connection errors?
- Ensure the backend is running on port 5000
- Check that CORS is enabled (it should be by default)

### Port already in use?
- Change the PORT in `backend/.env` to a different port (e.g., 5001)
- Update the proxy in `frontend/package.json` if needed
