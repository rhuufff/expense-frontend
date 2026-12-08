import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { CATEGORIES } from "../constants.js"
import { useExpenses } from "../context/ExpenseContext.jsx"

function today() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function AddExpense() {
  const { addExpense } = useExpenses()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: CATEGORIES[0],
    date: today(),
  })
  const [error, setError] = useState("")

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const amount = Number(form.amount)
    if (
      !form.title.trim() ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !form.date
    ) {
      setError("Title likho, amount 0 se zyada daalo, aur date chuno")
      return
    }

    addExpense({
      title: form.title.trim(),
      amount,
      category: form.category,
      date: form.date,
    })
    navigate("/expenses")
  }

  return (
    <section>
      <h1>Add Expense</h1>
      <form onSubmit={handleSubmit} className="card form">
        <label className="field">
          Title
          <input name="title" value={form.title} onChange={handleChange} />
        </label>

        <label className="field">
          Amount (₹)
          <input
            name="amount"
            type="number"
            min="0"
            step="0.01"
            value={form.amount}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          Category
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          Date
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
          />
        </label>

        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}

        <button type="submit" className="btn">
          Add Expense
        </button>
      </form>
    </section>
  )
}

export default AddExpense
