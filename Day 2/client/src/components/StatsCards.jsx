import React from 'react'

const StatsCards = ({ stats }) => {
    const cards = [
        { label: 'Total Tasks', value: stats.total, accent: 'text-white' },
        { label: 'To Do', value: stats.todo, accent: 'text-sky-400' },
        { label: 'In Progress', value: stats.inProgress, accent: 'text-amber-400' },
        { label: 'Done', value: stats.done, accent: 'text-emerald-400' },
        { label: 'Overdue', value: stats.overdue, accent: 'text-rose-400' },
    ];
    return (
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {cards.map((card) => (
                <div
                    key={card.label}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
                >
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        {card.label}
                    </p>
                    <p className={`mt-2 text-2xl font-bold ${card.accent}`}>{card.value}</p>
                </div>
            ))}
        </section>
    )
}

export default StatsCards