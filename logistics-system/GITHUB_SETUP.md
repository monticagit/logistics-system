# GitHub Setup Instructions

## Initial Setup

1. Create a new repository on GitHub (e.g., `logistics-system`)

2. Add the remote repository:
```bash
git remote add origin https://github.com/YOUR_USERNAME/logistics-system.git
```

3. Stage and commit all files:
```bash
git add .
git commit -m "Initial commit: Logistics system with map tracking, tasks, shipments, and exceptions"
```

4. Push to GitHub:
```bash
git branch -M main
git push -u origin main
```

## Environment Variables

### Backend (.env)
Create a `.env` file in the `backend` directory:
```
PORT=5000
MAPBOX_ACCESS_TOKEN=your_mapbox_token_here
```

### Frontend
Create a `.env` file in the `frontend` directory:
```
REACT_APP_MAPBOX_TOKEN=your_mapbox_token_here
```

## Getting Mapbox Token

1. Go to https://www.mapbox.com/
2. Sign up for a free account
3. Navigate to your account tokens page
4. Copy your default public token
5. Add it to both `.env` files

## Running the Application

### Development

**Backend:**
```bash
cd backend
npm install
npm start
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

The frontend will run on http://localhost:3000
The backend will run on http://localhost:5000

## Deployment Options

### Option 1: Netlify (Frontend) + Railway/Heroku (Backend)

### Option 2: Vercel (Full Stack)

### Option 3: Docker Deployment
