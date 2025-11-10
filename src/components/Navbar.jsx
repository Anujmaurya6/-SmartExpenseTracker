import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-lg font-bold">ET</div>
          <div>
            <h1 className="text-white text-xl font-semibold">Expense Tracker</h1>
            <p className="text-slate-300 text-sm">Track. Save. Grow.</p>
          </div>
        </div>
        <nav className="flex gap-4">
          <NavLink to="/" className={({ isActive }) => isActive ? 'text-indigo-400' : 'text-slate-300 hover:text-white'}>Home</NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'text-indigo-400' : 'text-slate-300 hover:text-white'}>Dashboard</NavLink>
          <NavLink to="/reports" className={({ isActive }) => isActive ? 'text-indigo-400' : 'text-slate-300 hover:text-white'}>Reports</NavLink>
        </nav>
      </div>
    </header>
  )
}
