import React, { useMemo } from 'react'
import { useExpenses } from '../context/ExpenseContext'

export default function ExpenseList({ filter }) {
  const { expenses, remove } = useExpenses()

  const filtered = useMemo(() => {
    return expenses.filter(e => {
      const matchesQ = !filter.q || e.desc.toLowerCase().includes(filter.q.toLowerCase())
      const matchesC = filter.category === 'All' || e.category === filter.category
      return matchesQ && matchesC
    })
  }, [expenses, filter])

  if (!filtered.length) return <div className="text-slate-400">No expenses yet.</div>

  return (
    <div className="space-y-3">
      {filtered.map(exp => (
        <div key={exp.id} className="flex items-center justify-between bg-slate-800 p-3 rounded">
          <div>
            <div className="font-semibold">{exp.desc}</div>
            <div className="text-sm text-slate-400">{exp.category} • {exp.date || '—'}</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="font-medium">₹ {exp.amount}</div>
            <button onClick={() => {
              if (confirm('Delete this expense?')) remove(exp.id)
            }} className="text-sm px-3 py-1 bg-red-600 rounded">Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
