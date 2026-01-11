import React from 'react';
import './TasksList.css';

const TasksList = ({ tasks }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}`;
  };

  return (
    <div className="tasks-card">
      <div className="card-header">
        <h3>Tasks {tasks.length}</h3>
        <a href="#" className="see-all-link">See all</a>
      </div>
      <div className="tasks-list">
        {tasks.slice(0, 10).map((task) => (
          <div key={task.id} className={`task-item ${task.isOverdue ? 'overdue' : ''}`}>
            <div className="task-icon">{task.icon}</div>
            <div className="task-content">
              <div className="task-id">{task.id}</div>
              <div className="task-description">{task.description}</div>
              <div className="task-details">{task.details}</div>
              <div className="task-due-date">Due {formatDate(task.dueDate)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasksList;
