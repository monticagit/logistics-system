import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import MapTracking from './components/MapTracking';
import TasksList from './components/TasksList';
import ShipmentList from './components/ShipmentList';
import ShipmentExceptions from './components/ShipmentExceptions';
import KPICards from './components/KPICards';
import axios from 'axios';

function App() {
  const [shipments, setShipments] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [exceptions, setExceptions] = useState([]);
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [shipmentsRes, tasksRes, exceptionsRes, kpisRes] = await Promise.all([
          axios.get('/api/shipments'),
          axios.get('/api/tasks'),
          axios.get('/api/exceptions'),
          axios.get('/api/kpis')
        ]);

        setShipments(shipmentsRes.data);
        setTasks(tasksRes.data);
        setExceptions(exceptionsRes.data);
        setKpis(kpisRes.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <Navbar />
      <div className="dashboard-container">
        <div className="main-content">
          <div className="header-section">
            <h1>Hello Ryan!</h1>
            <div className="header-actions">
              <button className="btn-secondary">Book a shipment</button>
              <button className="btn-primary">Search freight rates</button>
            </div>
          </div>
          {kpis && (
            <div className="task-summary">
              There are <strong>{kpis.tasks.overdue} overdue tasks</strong> and {kpis.tasks.dueToday} are due today.
            </div>
          )}
          
          <div className="content-grid">
            <div className="left-sidebar">
              {kpis && <KPICards kpis={kpis} />}
              <TasksList tasks={tasks} />
            </div>
            
            <div className="right-content">
              <MapTracking shipments={shipments} />
              <ShipmentList shipments={shipments} />
              <ShipmentExceptions exceptions={exceptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
