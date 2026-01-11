import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import './ShipmentExceptions.css';

const ShipmentExceptions = ({ exceptions }) => {
  const chartData = exceptions.map(exception => ({
    name: exception.name,
    low: exception.low,
    medium: exception.medium,
    high: exception.high,
    total: exception.count
  }));

  return (
    <div className="exceptions-card">
      <div className="card-header">
        <h2>Shipment Exceptions</h2>
        <div className="header-actions">
          <button className="filter-btn active">All</button>
          <span className="action-icon">⚡</span>
        </div>
      </div>
      <div className="exceptions-chart">
        <ResponsiveContainer width="100%" height={600}>
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 200, bottom: 5 }}
            barCategoryGap="10%"
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              type="number" 
              label={{ value: '# of exceptions', position: 'insideBottom', offset: -5 }}
              stroke="#6b7280"
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <YAxis 
              type="category" 
              dataKey="name" 
              width={180}
              stroke="#6b7280"
              tick={{ fill: '#6b7280', fontSize: 12 }}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '6px' }}
              labelStyle={{ color: '#1a1a1a', fontWeight: 600 }}
            />
            <Bar dataKey="low" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
            <Bar dataKey="medium" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} />
            <Bar dataKey="high" stackId="a" fill="#ec4899" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-color low"></span>
          <span>Low urgent</span>
        </div>
        <div className="legend-item">
          <span className="legend-color medium"></span>
          <span>Medium urgent</span>
        </div>
        <div className="legend-item">
          <span className="legend-color high"></span>
          <span>High urgent</span>
        </div>
      </div>
    </div>
  );
};

export default ShipmentExceptions;
