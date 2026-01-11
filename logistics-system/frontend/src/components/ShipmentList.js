import React, { useState } from 'react';
import './ShipmentList.css';

const ShipmentList = ({ shipments }) => {
  const [sortBy, setSortBy] = useState('deliveryDate');
  const [showAll, setShowAll] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}`;
  };

  const sortedShipments = [...shipments].sort((a, b) => {
    if (sortBy === 'deliveryDate') {
      return new Date(a.deliveryDate) - new Date(b.deliveryDate);
    }
    return 0;
  });

  const displayedShipments = showAll ? sortedShipments : sortedShipments.slice(0, 10);

  return (
    <div className="shipment-list-card">
      <div className="card-header">
        <h3>Shipment List {shipments.length}</h3>
        <div className="header-actions">
          <select 
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="deliveryDate">Sort by: Delivery Date</option>
          </select>
          <a href="#" className="see-all-link" onClick={(e) => { e.preventDefault(); setShowAll(!showAll); }}>
            See all
          </a>
        </div>
      </div>
      <div className="shipment-list">
        {displayedShipments.map((shipment) => (
          <div key={shipment.id} className="shipment-item">
            <div className="shipment-icon">📦</div>
            <div className="shipment-content">
              <div className="shipment-header">
                <span className="shipment-id">{shipment.id}</span>
                <span className="shipment-route">{shipment.route}</span>
              </div>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar" 
                  style={{ width: `${shipment.progress}%` }}
                ></div>
              </div>
              <div className="shipment-status">{shipment.status}</div>
              <div className="shipment-footer">
                <span className="shipment-location">
                  📍 {shipment.location}
                </span>
                <span className="shipment-date">{formatDate(shipment.deliveryDate)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShipmentList;
