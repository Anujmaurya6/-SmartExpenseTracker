import React, { createContext, useReducer, useContext, useEffect } from 'react'
import { v4 as uuid } from 'uuid'

const ExpenseContext = createContext()

const initialState = {
  expenses: JSON.parse(localStorage.getItem('expenses') || '[]')
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return { ...state, expenses: [action.payload, ...state.expenses] }
    case 'EDIT':
      return { ...state, expenses: state.expenses.map(e => e.id === action.payload.id ? action.payload : e) }
    case 'DELETE':
      return { ...state, expenses: state.expenses.filter(e => e.id !== action.payload) }
    case 'SET':
      return { ...state, expenses: action.payload }
    default:
      return state
  }
}

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(state.expenses))
  }, [state.expenses])

  const add = (data) => dispatch({ type: 'ADD', payload: { ...data, id: uuid() } })
  const edit = (data) => dispatch({ type: 'EDIT', payload: data })
  const remove = (id) => dispatch({ type: 'DELETE', payload: id })
  const setAll = (arr) => dispatch({ type: 'SET', payload: arr })

  return (
    <ExpenseContext.Provider value={{ expenses: state.expenses, add, edit, remove, setAll }}>
      {children}
    </ExpenseContext.Provider>
  )
}

export const useExpenses = () => useContext(ExpenseContext)
