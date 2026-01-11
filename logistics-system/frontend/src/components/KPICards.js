import React from 'react';
import './KPICards.css';

const KPICards = ({ kpis }) => {
  if (!kpis) return null;

  const cards = [
    {
      title: 'Shipments',
      total: kpis.shipments.total,
      change: kpis.shipments.change,
      highlight: {
        text: `${kpis.shipments.withExceptions} with exceptions`,
        isException: true
      },
      items: [
        { label: 'Location', icon: '📍' },
        { label: 'Milestones', icon: '🏁' },
        { label: 'Exceptions', icon: '⚠️', active: true },
        { label: 'Allocation', icon: '📦' },
        { label: 'Quotes & Bookings', icon: '📄' }
      ]
    },
    {
      title: 'Products',
      total: kpis.products.total,
      change: kpis.products.change,
      highlight: {
        text: `${kpis.products.missedCargoReadyDate} missed cargo ready date`,
        isException: true
      },
      items: [
        { label: 'Purchase Cost', icon: '💰' },
        { label: 'Purchase Orders', icon: '📋' },
        { label: 'Order Exceptions', icon: '⚠️' }
      ]
    },
    {
      title: 'Containers',
      total: kpis.containers.total,
      change: kpis.containers.change,
      highlight: {
        text: `$${kpis.containers.estPastFreeTime.toLocaleString()} Est. past free time`,
        isException: true
      },
      items: [
        { label: 'Demurrage & Detention', icon: '⏱️' }
      ]
    },
    {
      title: 'Customs Declarations',
      total: kpis.customsDeclarations.total,
      change: kpis.customsDeclarations.change,
      highlight: {
        text: `${kpis.customsDeclarations.underHoldOrExam} under hold or exam`,
        isException: true
      },
      items: [
        { label: 'Customs Release Status', icon: '✅' },
        { label: 'Customs Exceptions', icon: '⚠️' }
      ]
    }
  ];

  return (
    <div className="kpi-cards">
      {cards.map((card, index) => (
        <div key={index} className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-title">{card.title}</div>
            {card.title === 'Containers' && (
              <button className="reset-btn">Reset</button>
            )}
          </div>
          <div className="kpi-total">{card.total.toLocaleString()}</div>
          <div className="kpi-change">+{card.change} since last week</div>
          {card.highlight && (
            <div className={`kpi-highlight ${card.highlight.isException ? 'exception' : ''}`}>
              <span className="exception-dot"></span>
              {card.highlight.text}
            </div>
          )}
          <div className="kpi-items">
            {card.items.map((item, itemIndex) => (
              <div key={itemIndex} className={`kpi-item ${item.active ? 'active' : ''}`}>
                <span className="kpi-item-icon">{item.icon}</span>
                <span className="kpi-item-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;
