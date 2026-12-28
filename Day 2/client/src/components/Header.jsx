import React from 'react'

const Header = ({ totalTasks, onRefresh, loading }) => {
    return (
        <div>
            <header className="flex flex-col gap-3 border-b border-slate-800 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-0.5 text-xs font-medium text-cyan-300">
                        MERN Day 2 · Dashboard
                    </span>
                    <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
                        Task Control Board
                    </h1>
                    <p className="text-sm text-slate-400">
                        Modular React views connected to Mongoose validation APIs ({totalTasks} total)
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onRefresh}
                    disabled={loading}
                    className="self-start rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-500/60 hover:text-white disabled:opacity-50 sm:self-auto"
                >
                    {loading ? 'Refreshing...' : 'Refresh'}
                </button>
            </header>
        </div>
    )
}

export default Header