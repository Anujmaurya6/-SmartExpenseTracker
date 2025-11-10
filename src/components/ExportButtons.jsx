import React, { useCallback } from 'react'
import { useExpenses } from '../context/ExpenseContext'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export default function ExportButtons({ rootRef }) {
  const { expenses } = useExpenses()

  const exportExcel = useCallback(() => {
    const ws = XLSX.utils.json_to_sheet(expenses.map(e => ({
      Description: e.desc,
      Category: e.category,
      Date: e.date || '',
      Amount: e.amount
    })))
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Expenses')
    XLSX.writeFile(wb, 'expenses.xlsx')
  }, [expenses])

  const exportPDF = useCallback(async () => {
    if (!rootRef?.current) return alert('Nothing to export')
    try {
      const canvas = await html2canvas(rootRef.current, { scale: 2 })
      const img = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'pt', 'a4')
      const imgProps = pdf.getImageProperties(img)
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width
      pdf.addImage(img, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save('expenses.pdf')
    } catch (err) {
      console.error(err)
      alert('Failed to export PDF')
    }
  }, [rootRef])

  return (
    <div className="flex gap-2">
      <button onClick={exportExcel} className="px-3 py-2 bg-emerald-500 rounded">Export Excel</button>
      <button onClick={exportPDF} className="px-3 py-2 bg-indigo-500 rounded">Export PDF</button>
    </div>
  )
}
