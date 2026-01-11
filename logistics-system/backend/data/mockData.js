// Mock data generator for logistics system

const generateShipments = () => {
  const routes = [
    { from: 'Shanghai', to: 'Los Angeles', fromCoords: [121.47, 31.23], toCoords: [-118.24, 34.05] },
    { from: 'Hong Kong', to: 'New York', fromCoords: [114.16, 22.28], toCoords: [-74.01, 40.71] },
    { from: 'Singapore', to: 'Rotterdam', fromCoords: [103.85, 1.29], toCoords: [4.48, 51.92] },
    { from: 'Busan', to: 'Long Beach', fromCoords: [129.08, 35.18], toCoords: [-118.19, 33.77] },
    { from: 'Shenzhen', to: 'Genoa', fromCoords: [114.06, 22.54], toCoords: [8.94, 44.41] },
    { from: 'Ningbo', to: 'Hamburg', fromCoords: [121.54, 29.87], toCoords: [9.99, 53.55] },
    { from: 'Tokyo', to: 'Seattle', fromCoords: [139.69, 35.69], toCoords: [-122.33, 47.61] },
  ];

  const statuses = [
    'Awaiting Arrival at Departure Port',
    'In Transit to Arrival Port',
    'In Transit to Final Destination',
    'Customs Clearance',
    'Delivered'
  ];

  const shipments = [];
  const exceptionCategories = [
    'Appointment & confirmation',
    'Billing & credit holds',
    'Cancellations & reroutes',
    'Customs & regulatory holds',
    'Damage, loss & quality',
    'Data mismatches & corrections',
    'Missing or incomplete booking data',
    'Missing or incomplete documents',
    'Missing or incomplete shipper data',
    'Operational delays & resource issues',
    'Reviews & approvals',
    'Schedule updates',
    'Other'
  ];

  for (let i = 0; i < 171; i++) {
    const route = routes[Math.floor(Math.random() * routes.length)];
    const hasException = Math.random() > 0.5;
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + Math.floor(Math.random() * 60));
    
    shipments.push({
      id: `FLEX-${2000000 + i}`,
      route: `${route.from} to ${route.to}`,
      fromCoords: route.fromCoords,
      toCoords: route.toCoords,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      progress: Math.floor(Math.random() * 100),
      deliveryDate: deliveryDate.toISOString().split('T')[0],
      location: route.to,
      exception: hasException,
      exceptionCategory: hasException ? exceptionCategories[Math.floor(Math.random() * exceptionCategories.length)] : null,
      priority: hasException ? (Math.random() > 0.7 ? 'high' : 'low') : null
    });
  }

  return shipments;
};

const generateTasks = () => {
  const taskTypes = [
    { icon: '📄', type: 'Submit Supplier Info' },
    { icon: '✈️', type: 'Booking Approval Required' },
    { icon: '📋', type: 'Document Review' },
    { icon: '✅', type: 'Customs Clearance' },
    { icon: '🔍', type: 'Quality Inspection' }
  ];

  const tasks = [];
  const today = new Date();
  
  for (let i = 0; i < 25; i++) {
    const taskType = taskTypes[Math.floor(Math.random() * taskTypes.length)];
    const daysOffset = Math.floor(Math.random() * 20) - 10; // -10 to +10 days
    const dueDate = new Date(today);
    dueDate.setDate(dueDate.getDate() + daysOffset);
    const isOverdue = dueDate < today;
    const daysOverdue = isOverdue ? Math.floor((today - dueDate) / (1000 * 60 * 60 * 24)) : 0;
    
    tasks.push({
      id: `FLEX-${3300000 + i}`,
      type: taskType.type,
      icon: taskType.icon,
      description: `${taskType.type} - Shipment ${2000000 + i}`,
      dueDate: dueDate.toISOString().split('T')[0],
      isOverdue: isOverdue,
      daysOverdue: daysOverdue,
      shipmentId: `FLEX-${2000000 + i}`,
      details: isOverdue 
        ? `${taskType.type} ${daysOverdue} days overdue`
        : `${taskType.type} - ${Math.floor(Math.random() * 10) + 1} rule(s) violated`
    });
  }

  return tasks.sort((a, b) => {
    if (a.isOverdue && !b.isOverdue) return -1;
    if (!a.isOverdue && b.isOverdue) return 1;
    return new Date(a.dueDate) - new Date(b.dueDate);
  });
};

const generateExceptions = () => {
  const categories = [
    { name: 'Appointment & confirmation', count: Math.floor(Math.random() * 10) + 5 },
    { name: 'Billing & credit holds', count: Math.floor(Math.random() * 8) + 3 },
    { name: 'Cancellations & reroutes', count: Math.floor(Math.random() * 15) + 8 },
    { name: 'Customs & regulatory holds', count: Math.floor(Math.random() * 12) + 4 },
    { name: 'Damage, loss & quality', count: Math.floor(Math.random() * 7) + 2 },
    { name: 'Data mismatches & corrections', count: Math.floor(Math.random() * 10) + 5 },
    { name: 'Missing or incomplete booking data', count: Math.floor(Math.random() * 8) + 4 },
    { name: 'Missing or incomplete documents', count: Math.floor(Math.random() * 12) + 6 },
    { name: 'Missing or incomplete shipper data', count: Math.floor(Math.random() * 9) + 5 },
    { name: 'Operational delays & resource issues', count: Math.floor(Math.random() * 18) + 10 },
    { name: 'Reviews & approvals', count: Math.floor(Math.random() * 10) + 5 },
    { name: 'Schedule updates', count: Math.floor(Math.random() * 8) + 4 },
    { name: 'Other', count: Math.floor(Math.random() * 6) + 2 }
  ];

  return categories.map(cat => ({
    ...cat,
    low: Math.floor(cat.count * 0.6),
    medium: Math.floor(cat.count * 0.3),
    high: cat.count - Math.floor(cat.count * 0.6) - Math.floor(cat.count * 0.3)
  }));
};

const generateKPIs = () => {
  return {
    shipments: {
      total: 415,
      change: 15,
      withExceptions: 87
    },
    products: {
      total: 2589,
      change: 15,
      missedCargoReadyDate: 204
    },
    containers: {
      total: 567,
      change: 15,
      estPastFreeTime: 3596
    },
    customsDeclarations: {
      total: 316,
      change: 15,
      underHoldOrExam: 18
    },
    tasks: {
      overdue: 3,
      dueToday: 3,
      total: 25
    }
  };
};

let shipmentsCache = null;
let tasksCache = null;
let exceptionsCache = null;

const getShipments = () => {
  if (!shipmentsCache) {
    shipmentsCache = generateShipments();
  }
  return shipmentsCache;
};

const getTasks = () => {
  if (!tasksCache) {
    tasksCache = generateTasks();
  }
  return tasksCache;
};

const getExceptions = () => {
  if (!exceptionsCache) {
    exceptionsCache = generateExceptions();
  }
  return exceptionsCache;
};

const getKPIs = () => {
  return generateKPIs();
};

module.exports = {
  getShipments,
  getTasks,
  getExceptions,
  getKPIs
};
