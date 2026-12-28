import React from 'react'
import TaskCard from './TaskCard'

const TaskList = ({ tasks, loading, onStatusChange, onDelete }) => {
    if (loading) {
        return (
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-8 text-center text-sm text-slate-400">
                Loading tasks...
            </div>
        );
    }

    if (tasks.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
                No tasks match your current filters. Add a task using the form.
            </div>
        );
    }
    return (
        <div className="space-y-4">
            {tasks.map((task) => (
                <TaskCard
                    key={task._id}
                    task={task}
                    onStatusChange={onStatusChange}
                    onDelete={onDelete}
                />
            ))}
        </div>
    )
}

export default TaskList