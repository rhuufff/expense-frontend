import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react"
import * as api from "../api.js"

const ExpenseContext = createContext(null)

function expenseReducer(state, action) {
  switch (action.type) {
    case "loaded":
      return { ...state, expenses: action.expenses }
    case "added":
      return { ...state, expenses: [action.expense, ...state.expenses] }
    case "deleted":
      return {
        ...state,
        expenses: state.expenses.filter(
          (expense) => expense.id !== action.id
        ),
      }
    case "updated":
      return {
        ...state,
        expenses: state.expenses.map((expense) =>
          expense.id === action.expense.id ? action.expense : expense
        ),
      }
    default:
      return state
  }
}

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(expenseReducer, { expenses: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let ignore = false

    api
      .getExpenses()
      .then((expenses) => {
        if (ignore) return
        dispatch({ type: "loaded", expenses })
        setError("")
      })
      .catch(() => {
        if (ignore) return
        setError("Expenses load nahi ho paaye. Backend chal raha hai?")
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [])

  async function addExpense(expense) {
    try {
      const saved = await api.addExpense(expense)
      dispatch({ type: "added", expense: saved })
      setError("")
      return true
    } catch {
      setError("Expense save nahi hua. Backend chal raha hai?")
      return false
    }
  }

  async function deleteExpense(id) {
    try {
      await api.deleteExpense(id)
      dispatch({ type: "deleted", id })
      setError("")
      return true
    } catch {
      setError("Expense delete nahi hua. Backend chal raha hai?")
      return false
    }
  }

  async function updateExpense(expense) {
    try {
      const { id, ...data } = expense
      const saved = await api.updateExpense(id, data)
      dispatch({ type: "updated", expense: saved })
      setError("")
      return true
    } catch {
      setError("Expense update nahi hua. Backend chal raha hai?")
      return false
    }
  }

  return (
    <ExpenseContext.Provider
      value={{
        expenses: state.expenses,
        addExpense,
        deleteExpense,
        updateExpense,
        storageError: error,
        loading,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  )
}

// The provider and its hook intentionally share the context module.
// eslint-disable-next-line react-refresh/only-export-components
export function useExpenses() {
  const context = useContext(ExpenseContext)
  if (!context) {
    throw new Error("useExpenses ko ExpenseProvider ke andar use karo")
  }
  return context
}
