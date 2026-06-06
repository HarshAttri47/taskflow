import React from 'react';

const priorityLabel = { low: 'Low', medium: 'Medium', high: 'High' };

const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const isCompleted = task.status === 'completed';
  const due = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = due && !isCompleted && due < new Date();

  const formatDate = (d) =>
    d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className={`task-card${isCompleted ? ' completed' : ''}`}>
      {/* Checkbox */}
      <button
        className={`task-check${isCompleted ? ' checked' : ''}`}
        onClick={() => onToggle(task._id)}
        title={isCompleted ? 'Mark as pending' : 'Mark as done'}
      >
        {isCompleted && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="task-body">
        <div className="task-title">{task.title}</div>
        {task.description && <div className="task-desc">{task.description}</div>}
        <div className="task-meta">
          <span className={`badge badge-${task.priority}`}>{priorityLabel[task.priority]}</span>
          <span className={`badge badge-${task.status}`}>
            {isCompleted ? '✓ Done' : '● Pending'}
          </span>
          {due && (
            <span className={`task-due${isOverdue ? ' overdue' : ''}`}>
              {isOverdue ? '⚠ ' : '📅 '}
              {formatDate(due)}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="task-actions">
        <button className="btn btn-icon" onClick={() => onEdit(task)} title="Edit">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
        </button>
        <button className="btn btn-icon" onClick={() => onDelete(task._id)} title="Delete"
          style={{ color: 'var(--danger)' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
