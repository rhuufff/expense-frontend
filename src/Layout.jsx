import { NavLink, Outlet } from "react-router-dom"
import { useExpenses } from "./context/ExpenseContext.jsx"

function Layout() {
  const { storageError } = useExpenses()

  return (
    <>
      <nav className="navbar" aria-label="Main navigation">
        <span className="brand">💰 Expense Tracker</span>
        <NavLink to="/" end className="nav-link">
          Dashboard
        </NavLink>
        <NavLink to="/expenses" className="nav-link">
          Expenses
        </NavLink>
        <NavLink to="/add" className="nav-link">
          Add Expense
        </NavLink>
      </nav>

      <main className="container">
        {storageError && (
          <p role="alert" className="error section">
            {storageError}
          </p>
        )}
        <Outlet />
      </main>
    </>
  )
}

export default Layout
