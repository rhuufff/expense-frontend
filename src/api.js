const API = import.meta.env.VITE_API_URL

async function request(path, options) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  })
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

export const getExpenses = () => request("/expenses")

export const addExpense = (expense) =>
  request("/expenses", { method: "POST", body: JSON.stringify(expense) })

export const updateExpense = (id, expense) =>
  request(`/expenses/${id}`, { method: "PUT", body: JSON.stringify(expense) })

export const deleteExpense = (id) =>
  request(`/expenses/${id}`, { method: "DELETE" })
