import React, { useState, useCallback } from 'react';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const {
    tasks, stats, loading, pagination, filters,
    applyFilters, goToPage, createTask, updateTask, toggleTask, deleteTask,
  } = useTasks();

  const [modal, setModal] = useState({ open: false, task: null });

  const handleFilterChange = useCallback((key, value) => {
    applyFilters({ ...filters, [key]: value });
  }, [filters, applyFilters]);

  const handleSave = useCallback(async (data) => {
    if (modal.task) {
      await updateTask(modal.task._id, data);
    } else {
      await createTask(data);
    }
  }, [modal.task, updateTask, createTask]);

  const handleDelete = useCallback((id) => {
    if (window.confirm('Delete this task?')) deleteTask(id);
  }, [deleteTask]);

  const handleToggle = useCallback(async (id) => {
    await toggleTask(id);
  }, [toggleTask]);

  const completionPct = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="app-container">
      <Navbar />
      <main className="dashboard">

        {/* Stats */}
        <div className="stats-bar">
          <div className="stat-card">
            <div className="stat-icon total">📋</div>
            <div>
              <div className="stat-num">{stats.total}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon done">✅</div>
            <div>
              <div className="stat-num" style={{ color: 'var(--success)' }}>{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon pending">⏳</div>
            <div>
              <div className="stat-num" style={{ color: 'var(--warning)' }}>{stats.pending}</div>
              <div className="stat-label">Pending · {completionPct}% done</div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="controls">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="form-input search-input"
              placeholder="Search tasks…"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>
          <select
            className="form-select filter-select"
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <select
            className="form-select filter-select"
            value={filters.priority}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
          >
            <option value="">All Priority</option>
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
          <button
            className="btn btn-primary"
            onClick={() => setModal({ open: true, task: null })}
            style={{ flexShrink: 0 }}
          >
            + New Task
          </button>
        </div>

        {/* Task list */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 64, color: 'var(--text-muted)' }}>
            <span className="spinner" style={{ width: 28, height: 28, borderWidth: 3 }} />
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🗒️</div>
            <h3>{filters.search || filters.status || filters.priority ? 'No tasks match your filters' : 'No tasks yet'}</h3>
            <p style={{ fontSize: 14 }}>
              {filters.search || filters.status || filters.priority
                ? 'Try different filters or clear them.'
                : 'Create your first task to get started.'}
            </p>
            {!filters.search && !filters.status && !filters.priority && (
              <button
                className="btn btn-primary"
                style={{ marginTop: 20 }}
                onClick={() => setModal({ open: true, task: null })}
              >
                + Create Task
              </button>
            )}
          </div>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggle={handleToggle}
                onEdit={(t) => setModal({ open: true, task: t })}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="pagination">
            <button
              className="btn btn-ghost page-btn"
              disabled={pagination.page === 1}
              onClick={() => goToPage(pagination.page - 1)}
            >
              ← Prev
            </button>
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                className={`btn page-btn${p === pagination.page ? ' active' : ' btn-ghost'}`}
                onClick={() => goToPage(p)}
              >
                {p}
              </button>
            ))}
            <button
              className="btn btn-ghost page-btn"
              disabled={pagination.page === pagination.totalPages}
              onClick={() => goToPage(pagination.page + 1)}
            >
              Next →
            </button>
          </div>
        )}
      </main>

      {modal.open && (
        <TaskModal
          task={modal.task}
          onClose={() => setModal({ open: false, task: null })}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default Dashboard;
