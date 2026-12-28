import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import FilterBar from './components/FilterBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchTasks = async () => {
    setLoading(true);
    setApiError('');
    try {
      const res = await fetch('/api/tasks');
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
      setTasks(data.data || []);
    } catch (err) {
      setApiError(`Could not load tasks: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (payload) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return {
          ok: false,
          message: data.message || `HTTP ${res.status}`,
          errors: data.errors || null,
        };
      }
      setTasks((prev) => [data.data, ...prev]);
      return { ok: true };
    } catch (err) {
      return { ok: false, message: `Network error: ${err.message}` };
    }
  };

  const handleStatusChange = async (id, status) => {
    setApiError('');
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
      setTasks((prev) => prev.map((t) => (t._id === id ? data.data : t)));
    } catch (err) {
      setApiError(`Could not update task: ${err.message}`);
    }
  };

  const handleDeleteTask = async (id) => {
    setApiError('');
    try {
      const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setApiError(`Could not delete task: ${err.message}`);
    }
  };

  const stats = useMemo(() => {
    return tasks.reduce(
      (acc, task) => {
        acc.total += 1;
        if (task.status === 'todo') acc.todo += 1;
        if (task.status === 'in-progress') acc.inProgress += 1;
        if (task.status === 'done') acc.done += 1;
        if (task.isOverdue) acc.overdue += 1;
        return acc;
      },
      { total: 0, todo: 0, inProgress: 0, done: 0, overdue: 0 }
    );
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      if (statusFilter !== 'all' && task.status !== statusFilter) return false;
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
      if (query) {
        const hay = `${task.title} ${task.description || ''}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [tasks, statusFilter, priorityFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <Header
          totalTasks={tasks.length}
          onRefresh={fetchTasks}
          loading={loading}
        />

        {apiError && (
          <div
            role="alert"
            className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
          >
            {apiError}
          </div>
        )}

        <StatsCards stats={stats} />

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TaskForm onAddTask={handleAddTask} />
          </div>
          <div className="lg:col-span-7">
            <TaskList
              tasks={filteredTasks}
              loading={loading}
              onStatusChange={handleStatusChange}
              onDelete={handleDeleteTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;