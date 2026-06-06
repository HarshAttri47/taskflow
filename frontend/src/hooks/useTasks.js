import { useState, useCallback, useEffect, useRef } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const LIMIT = 8;

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const searchTimer = useRef(null);

  const fetchStats = useCallback(async () => {
    try {
      const res = await api.get('/tasks/stats');
      setStats(res.data.stats);
    } catch (e) {}
  }, []);

  const fetchTasks = useCallback(async (page = 1, currentFilters = filters) => {
    setLoading(true);
    try {
      const params = { page, limit: LIMIT, ...currentFilters };
      Object.keys(params).forEach((k) => !params[k] && delete params[k]);
      const res = await api.get('/tasks', { params });
      setTasks(res.data.tasks);
      setPagination(res.data.pagination);
    } catch (e) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks(1, filters);
    fetchStats();
  }, []);

  const applyFilters = useCallback((newFilters) => {
    setFilters(newFilters);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => fetchTasks(1, newFilters), 350);
  }, [fetchTasks]);

  const goToPage = useCallback((page) => fetchTasks(page, filters), [fetchTasks, filters]);

  const createTask = useCallback(async (data) => {
    const res = await api.post('/tasks', data);
    toast.success('Task created!');
    await Promise.all([fetchTasks(1, filters), fetchStats()]);
    return res.data.task;
  }, [fetchTasks, fetchStats, filters]);

  const updateTask = useCallback(async (id, data) => {
    const res = await api.put(`/tasks/${id}`, data);
    setTasks((prev) => prev.map((t) => (t._id === id ? res.data.task : t)));
    toast.success('Task updated!');
    return res.data.task;
  }, []);

  const toggleTask = useCallback(async (id) => {
    const res = await api.patch(`/tasks/${id}/toggle`);
    setTasks((prev) => prev.map((t) => (t._id === id ? res.data.task : t)));
    fetchStats();
  }, [fetchStats]);

  const deleteTask = useCallback(async (id) => {
    await api.delete(`/tasks/${id}`);
    toast.success('Task deleted');
    await Promise.all([fetchTasks(pagination.page, filters), fetchStats()]);
  }, [fetchTasks, fetchStats, pagination.page, filters]);

  return {
    tasks, stats, loading, pagination, filters,
    applyFilters, goToPage, createTask, updateTask, toggleTask, deleteTask,
  };
};
