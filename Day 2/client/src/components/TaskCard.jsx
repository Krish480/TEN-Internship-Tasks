import React from 'react'
const PRIORITY_STYLES = {
    low: 'border-slate-600/40 bg-slate-700/30 text-slate-300',
    medium: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    high: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
};

const TaskCard = ({ task, onStatusChange, onDelete }) => {
    const formattedDue = task.dueDate
        ? new Date(task.dueDate).toLocaleDateString()
        : 'No due date';
    return (
        <article className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-slate-700">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <span
                            className={`rounded-full border px-2 py-0.5 text-[11px] font-medium uppercase ${PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.medium
                                }`}
                        >
                            {task.priority}
                        </span>
                        {task.isOverdue && (
                            <span className="rounded-full border border-rose-500/40 bg-rose-500/15 px-2 py-0.5 text-[11px] font-medium text-rose-300">
                                Overdue
                            </span>
                        )}
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-white">{task.title}</h3>
                    {task.description && (
                        <p className="mt-1 text-sm text-slate-400">{task.description}</p>
                    )}
                </div>

                <button
                    type="button"
                    onClick={() => onDelete(task._id)}
                    className="rounded-md px-2 py-1 text-xs font-medium text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300"
                >
                    Delete
                </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3 text-xs text-slate-400">
                <div className="flex flex-wrap gap-3">
                    <span>Est: {task.estimatedHours}h</span>
                    <span>Due: {formattedDue}</span>
                </div>

                <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task._id, e.target.value)}
                    aria-label={`Change status for ${task.title}`}
                    className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-200 outline-none focus:border-cyan-500"
                >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                </select>
            </div>
        </article>
    )
}

export default TaskCard