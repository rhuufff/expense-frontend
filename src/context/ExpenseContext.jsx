import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react"
import { CATEGORIES } from "../constants.js"

const ExpenseContext = createContext(null)
const STORAGE_KEY = "expenses"
const STORAGE_STATUS_EVENT = "expense-storage-status"

function expenseReducer(state, action) {
  switch (action.type) {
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
    case "storage-status":
      return { ...state, storageError: action.error }
    default:
      return state
  }
}

function isExpense(expense) {
  return (
    expense !== null &&
    typeof expense === "object" &&
    (typeof expense.id === "string" || Number.isFinite(expense.id)) &&
    typeof expense.title === "string" &&
    Number.isFinite(expense.amount) &&
    expense.amount > 0 &&
    CATEGORIES.includes(expense.category) &&
    typeof expense.date === "string"
  )
}

function loadExpenses() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return { expenses: [], storageError: "" }

    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed) || !parsed.every(isExpense)) {
      return {
        expenses: [],
        storageError:
          "Saved expense data is invalid. Add an expense to replace it.",
      }
    }

    return { expenses: parsed, storageError: "" }
  } catch (error) {
    const details =
      error instanceof Error ? ` ${error.message}` : " Storage is unavailable."
    return {
      expenses: [],
      storageError: `Saved expenses could not be loaded.${details}`,
    }
  }
}

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(expenseReducer, null, loadExpenses)
  const [shouldPersist, setShouldPersist] = useState(false)
  const { expenses, storageError } = state

  useEffect(() => {
    function handleStorageStatus(event) {
      dispatch({ type: "storage-status", error: event.detail })
    }

    window.addEventListener(STORAGE_STATUS_EVENT, handleStorageStatus)
    return () =>
      window.removeEventListener(STORAGE_STATUS_EVENT, handleStorageStatus)
  }, [])

  useEffect(() => {
    if (!shouldPersist) return

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
      window.dispatchEvent(
        new CustomEvent(STORAGE_STATUS_EVENT, { detail: "" })
      )
    } catch (error) {
      const details =
        error instanceof Error ? ` ${error.message}` : " Storage is unavailable."
      window.dispatchEvent(
        new CustomEvent(STORAGE_STATUS_EVENT, {
          detail: `Expenses could not be saved.${details}`,
        })
      )
    }
  }, [expenses, shouldPersist])

  function addExpense(expense) {
    dispatch({
      type: "added",
      expense: { ...expense, id: Date.now() },
    })
    setShouldPersist(true)
  }

  function deleteExpense(id) {
    dispatch({ type: "deleted", id })
    setShouldPersist(true)
  }

  function updateExpense(expense) {
    dispatch({ type: "updated", expense })
    setShouldPersist(true)
  }

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        deleteExpense,
        updateExpense,
        storageError,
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
