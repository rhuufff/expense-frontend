import { Link } from "react-router-dom"
import { CATEGORIES } from "../constants.js"
import { useExpenses } from "../context/ExpenseContext.jsx"
import { useLocalStorage } from "../hooks/useLocalStorage.js"
import { formatCurrency } from "../utils.js"

function Dashboard() {
  const { expenses } = useExpenses()
  const [budget, setBudget] = useLocalStorage("budget", 0)

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const categoryTotals = CATEGORIES.map((category) => ({
    category,
    total: expenses
      .filter((expense) => expense.category === category)
      .reduce((sum, expense) => sum + expense.amount, 0),
  }))
  const recent = expenses.slice(0, 3)

  return (
    <section>
      <h1>Dashboard</h1>

      <div className="stats">
        <div className="card">
          <div className="stat-label">Total kharcha</div>
          <div className="stat-value">{formatCurrency(total)}</div>
        </div>
        <div className="card">
          <div className="stat-label">Total entries</div>
          <div className="stat-value">{expenses.length}</div>
        </div>
      </div>

      <div className="card section">
        <label className="field" htmlFor="monthly-budget">
          Monthly budget (₹)
          <input
            id="monthly-budget"
            type="number"
            min="0"
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value))}
          />
        </label>
        {budget > 0 && total > budget && (
          <p role="alert" className="error budget-warning">
            Budget se {formatCurrency(total - budget)} zyada kharch ho gaya!
          </p>
        )}
      </div>

      <div className="card section">
        <h2>Category-wise</h2>
        <ul className="cat-list">
          {categoryTotals.map((item) => (
            <li key={item.category}>
              <div className="cat-head">
                <span>{item.category}</span>
                <span>{formatCurrency(item.total)}</span>
              </div>
              <div className="bar">
                <div
                  className="bar-fill"
                  style={{
                    width: `${total ? (item.total / total) * 100 : 0}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2>Recent</h2>
        {recent.length === 0 ? (
          <p className="empty">
            Abhi kuch nahi. <Link to="/add">Pehla expense jodo</Link>
          </p>
        ) : (
          recent.map((expense) => (
            <div className="row" key={expense.id}>
              <span>{expense.title}</span>
              <strong>{formatCurrency(expense.amount)}</strong>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default Dashboard
