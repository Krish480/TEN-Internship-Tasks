import { useState } from 'react';

const INITIAL_FORM = {
  title: '',
  description: '',
  priority: 'medium',
  estimatedHours: '1',
  dueDate: '',
};

function validateForm(values) {
  const errors = {};
  const trimmedTitle = values.title.trim();

  if (!trimmedTitle) {
    errors.title = 'Task title is required.';
  } else if (trimmedTitle.length < 3) {
    errors.title = 'Title must be at least 3 characters long.';
  } else if (trimmedTitle.length > 100) {
    errors.title = 'Title cannot exceed 100 characters.';
  } else if (!/[a-zA-Z0-9]/.test(trimmedTitle)) {
    errors.title = 'Title must contain at least one letter or number.';
  }

  if (values.description.length > 500) {
    errors.description = 'Description cannot exceed 500 characters.';
  }

  if (values.estimatedHours !== '') {
    const hours = Number(values.estimatedHours);
    if (Number.isNaN(hours)) {
      errors.estimatedHours = 'Estimated hours must be a valid number.';
    } else if (hours < 0 || hours > 200) {
      errors.estimatedHours = 'Estimated hours must be between 0 and 200.';
    }
  }

  return errors;
}

const TaskForm = ({ onAddTask }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [formBanner, setFormBanner] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (formBanner) setFormBanner('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFormBanner('Please fix the errors below before adding the task.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      estimatedHours: form.estimatedHours === '' ? 1 : Number(form.estimatedHours),
      dueDate: form.dueDate || null,
    };

    setSubmitting(true);
    setFormBanner('');

    try {
      const result = await onAddTask(payload);
      if (result?.ok) {
        setForm(INITIAL_FORM);
        setErrors({});
      } else {
        if (result?.errors) setErrors(result.errors);
        setFormBanner(result?.message || 'Could not save task.');
      }
    } catch (err) {
      setFormBanner(`Unexpected error: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/70 p-5"
    >
      <h2 className="text-lg font-semibold text-white">Create New Task</h2>

      {formBanner && (
        <div
          role="alert"
          className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-300"
        >
          {formBanner}
        </div>
      )}

      <div>
        <label htmlFor="title" className="mb-1 block text-xs font-medium text-slate-300">
          Title *
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Build Mongoose virtuals"
          className={`w-full rounded-lg border bg-slate-950 px-3 py-2 text-sm text-white outline-none transition ${
            errors.title
              ? 'border-rose-500 focus:border-rose-400'
              : 'border-slate-700 focus:border-cyan-500'
          }`}
        />
        {errors.title && (
          <p role="alert" className="mt-1 text-xs text-rose-400">
            {errors.title}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-1 block text-xs font-medium text-slate-300"
        >
          Description ({form.description.length}/500)
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          value={form.description}
          onChange={handleChange}
          placeholder="Optional details about this task..."
          className={`w-full rounded-lg border bg-slate-950 px-3 py-2 text-sm text-white outline-none transition ${
            errors.description
              ? 'border-rose-500 focus:border-rose-400'
              : 'border-slate-700 focus:border-cyan-500'
          }`}
        />
        {errors.description && (
          <p role="alert" className="mt-1 text-xs text-rose-400">
            {errors.description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label
            htmlFor="priority"
            className="mb-1 block text-xs font-medium text-slate-300"
          >
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-cyan-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="estimatedHours"
            className="mb-1 block text-xs font-medium text-slate-300"
          >
            Est. Hours
          </label>
          <input
            id="estimatedHours"
            name="estimatedHours"
            type="number"
            value={form.estimatedHours}
            onChange={handleChange}
            className={`w-full rounded-lg border bg-slate-950 px-3 py-2 text-sm text-white outline-none transition ${
              errors.estimatedHours
                ? 'border-rose-500 focus:border-rose-400'
                : 'border-slate-700 focus:border-cyan-500'
            }`}
          />
          {errors.estimatedHours && (
            <p role="alert" className="mt-1 text-xs text-rose-400">
              {errors.estimatedHours}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="dueDate"
            className="mb-1 block text-xs font-medium text-slate-300"
          >
            Due Date
          </label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
      >
        {submitting ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
};

export default TaskForm;