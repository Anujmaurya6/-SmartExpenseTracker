import React, { useState } from 'react'
import { useExpenses } from '../context/ExpenseContext'

export default function ExpenseForm() {
  const { add, setAll } = useExpenses()
  const [form, setForm] = useState({ amount: '', desc: '', date: '', category: 'Food' })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.amount || !form.desc) return alert('Please fill required fields!')
    add({ amount: parseFloat(form.amount), desc: form.desc, date: form.date, category: form.category })
    setForm({ amount: '', desc: '', date: '', category: 'Food' })
  }

  // 🧹 Clear all expenses function
  const clearAll = () => {
    const confirmClear = window.confirm("Are you sure you want to clear all expenses?")
    if (confirmClear) {
      localStorage.removeItem('expenses') // remove from browser storage
      setAll([]) // reset context
      alert("All expenses cleared successfully!")
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      {/* Amount Input */}
      <input
        name="amount"
        value={form.amount}
        onChange={onChange}
        placeholder="Amount (₹)"
        type="number"
        className="w-full p-2 rounded bg-slate-700 text-white placeholder:text-slate-400 
                   focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
      />

      {/* Description Input */}
      <input
        name="desc"
        value={form.desc}
        onChange={onChange}
        placeholder="Description"
        className="w-full p-2 rounded bg-slate-700 text-white placeholder:text-slate-400 
                   focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
      />

      {/* Date Input */}
      <input
        name="date"
        value={form.date}
        onChange={onChange}
        type="date"
        className="w-full p-2 rounded bg-slate-700 text-white placeholder:text-slate-400 
                   focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
      />

      {/* Category Dropdown */}
      <select
        name="category"
        value={form.category}
        onChange={onChange}
        className="w-full p-2 rounded bg-slate-700 text-white placeholder:text-slate-400 
                   focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      {/* Add Expense Button */}
      <button
        type="submit"
        className="w-full py-2 rounded font-semibold text-white bg-gradient-to-r 
                   from-indigo-500 to-pink-500 hover:from-pink-500 hover:to-indigo-500 
                   transition-all duration-300 shadow-lg shadow-indigo-900/30"
      >
        Add Expense
      </button>

      {/* Clear All Button */}
      <button
        type="button"
        onClick={clearAll}
        className="w-full py-2 rounded font-semibold text-white bg-gradient-to-r 
                   from-red-600 to-orange-600 hover:from-orange-600 hover:to-red-600 
                   transition-all duration-300 shadow-md shadow-red-900/40"
      >
        Clear All
      </button>
    </form>
  )
}
