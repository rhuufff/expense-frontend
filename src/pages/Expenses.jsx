import { useState } from "react"
import { Link } from "react-router-dom"
import { CATEGORIES } from "../constants.js"
import { useExpenses } from "../context/ExpenseContext.jsx"
import { useDebounce } from "../hooks/useDebounce.js"
import { formatCurrency } from "../utils.js"

function Expenses() {
  const { expenses, deleteExpense, loading, storageError } = useExpenses()
  const [category, setCategory] = useState("All")
  const [search, setSearch] = useState("")
  const debouncedSearch = useDebounce(search)

  const categoryExpenses =
    category === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === category)
  const normalizedSearch = debouncedSearch.trim().toLowerCase()
  const visibleExpenses = categoryExpenses.filter((expense) =>
    expense.title.toLowerCase().includes(normalizedSearch)
  )
  const total = visibleExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  )

  return (
    <section>
      <h1>Expenses</h1>
      {storageError && (
        <p role="alert" className="error">
          {storageError}
        </p>
      )}

      <div className="toolbar">
        <select
          aria-label="Category filter"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <input
          type="search"
          aria-label="Search expenses by title"
          placeholder="Search expenses"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <strong>
          Total: {formatCurrency(total)} ({visibleExpenses.length} entries)
        </strong>
      </div>

      {loading ? (
        <p>Expenses load ho rahe hain...</p>
      ) : visibleExpenses.length === 0 ? (
        storageError ? null : (
          <div className="card empty">
            Koi expense nahi hai. <Link to="/add">Pehla expense jodo</Link>
          </div>
        )
      ) : (
        <ul className="expense-list">
          {visibleExpenses.map((expense) => (
            <li key={expense.id} className="card expense">
              <div>
                <div className="expense-title">{expense.title}</div>
                <div className="expense-meta">
                  <span className="badge">{expense.category}</span>
                  <span>{expense.date}</span>
                </div>
              </div>

              <div className="expense-right">
                <span className="amount">{formatCurrency(expense.amount)}</span>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => deleteExpense(expense.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Expenses
