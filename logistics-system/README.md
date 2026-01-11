# Logistics System

A modern, minimalistic logistics management system with real-time tracking, task management, and exception handling. Inspired by Flexport's design, built with Node.js and React.

## Features

- **Map Tracking**: Interactive world map (Mapbox) with shipment routes and exception indicators
- **Tasks Management**: Task list with overdue indicators and due dates
- **Upcoming Shipments**: Shipment list with progress tracking and status updates
- **Shipment Exceptions**: Visual dashboard with horizontal bar chart for tracking exceptions
- **Dashboard KPIs**: Statistics cards for shipments, products, containers, and customs declarations

## Tech Stack

- **Backend**: Node.js, Express
- **Frontend**: React, Mapbox GL JS, Recharts
- **Database**: JSON-based mock data (easily upgradeable to SQLite/PostgreSQL)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Mapbox account (free tier available) - [Get your token here](https://account.mapbox.com/access-tokens/)

### Installation

1. **Clone the repository** (or navigate to the directory if you already have it)
```bash
cd logistics-system
```

2. **Set up the backend**
```bash
cd backend
npm install
```

3. **Set up the frontend**
```bash
cd ../frontend
npm install
```

### Configuration

1. **Backend Environment Variables**

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MAPBOX_ACCESS_TOKEN=your_mapbox_token_here
```

2. **Frontend Environment Variables**

Create a `.env` file in the `frontend` directory:
```env
REACT_APP_MAPBOX_TOKEN=your_mapbox_token_here
```

### Running the Application

1. **Start the backend server** (from `backend` directory):
```bash
npm start
```
The backend will run on http://localhost:5000

2. **Start the frontend** (from `frontend` directory, in a new terminal):
```bash
npm start
```
The frontend will run on http://localhost:3000

## Project Structure

```
logistics-system/
├── backend/
│   ├── data/
│   │   └── mockData.js      # Mock data generator
│   ├── server.js            # Express server
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── MapTracking.js
│   │   │   ├── TasksList.js
│   │   │   ├── ShipmentList.js
│   │   │   ├── ShipmentExceptions.js
│   │   │   └── KPICards.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## GitHub Deployment

See [GITHUB_SETUP.md](./GITHUB_SETUP.md) for detailed instructions on setting up the repository and deploying to GitHub.

Quick setup:
```bash
git init
git add .
git commit -m "Initial commit: Logistics system"
git remote add origin https://github.com/YOUR_USERNAME/logistics-system.git
git branch -M main
git push -u origin main
```

## Features Overview

### Map Tracking
- Interactive world map showing all active shipments
- Blue lines for normal shipments
- Red lines for shipments with exceptions
- Markers at destination ports
- Search functionality to locate specific shipments

### Tasks
- List of all pending tasks
- Overdue tasks highlighted in red
- Due dates clearly displayed
- Task descriptions and details

### Shipment List
- Comprehensive list of all shipments
- Progress bars showing shipment status
- Sortable by delivery date
- Route information and current location

### Shipment Exceptions
- Horizontal bar chart showing exception categories
- Color-coded by urgency (low, medium, high)
- Interactive tooltips
- Filter options

### Dashboard KPIs
- Shipments: Total count, exceptions count
- Products: Total count, missed cargo ready dates
- Containers: Total count, demurrage estimates
- Customs Declarations: Total count, holds/exams

## License

MIT
