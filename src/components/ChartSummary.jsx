import React, { useMemo } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts'
import { useExpenses } from '../context/ExpenseContext'

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f7f', '#a28cff']

export default function ChartSummary() {
  const { expenses } = useExpenses()

  const byCategory = useMemo(() => {
    const map = {}
    expenses.forEach(e => { map[e.category] = (map[e.category] || 0) + Number(e.amount) })
    return Object.entries(map).map(([name, value]) => ({ name, value }))
  }, [expenses])

  const timeseries = useMemo(() => {
    const map = {}
    expenses.forEach(e => {
      const d = e.date || 'NoDate'
      map[d] = (map[d] || 0) + Number(e.amount)
    })
    // sort by date if possible (simple string sort okay for YYYY-MM-DD)
    return Object.keys(map).sort().map(k => ({ date: k, amount: map[k] }))
  }, [expenses])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="card">
        <h3 className="mb-2">Spending by Category</h3>
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={byCategory} dataKey="value" nameKey="name" outerRadius={80}>
                {byCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-2">Spending over time</h3>
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <LineChart data={timeseries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
