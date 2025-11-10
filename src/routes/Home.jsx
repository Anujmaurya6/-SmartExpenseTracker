import React, { useState, useRef, useCallback } from 'react'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'
import ExportButtons from '../components/ExportButtons'

export default function Home() {
  const printerRef = useRef()
  const [filter, setFilter] = useState({ q: '', category: 'All' })

  const onFilter = useCallback((e) => {
    setFilter(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }, [])

  return (
    <div ref={printerRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 card">
        <h2 className="text-lg font-semibold mb-3">Add Expense</h2>
        <ExpenseForm />
        <div className="mt-4">
          <ExportButtons rootRef={printerRef} />
        </div>
      </div>

      <div className="lg:col-span-2 card">
        <div className="flex gap-3 mb-4">
          <input name="q" value={filter.q} onChange={onFilter} placeholder="Search description..." className="flex-1 p-2 rounded bg-slate-800" />
          <select name="category" value={filter.category} onChange={onFilter} className="p-2 rounded bg-slate-800">
            <option>All</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Shopping</option>
            <option>Other</option>
          </select>
        </div>
        <ExpenseList filter={filter} />
      </div>
    </div>
  )
}
