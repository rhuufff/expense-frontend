import { Route, Routes } from "react-router-dom"
import Layout from "./Layout.jsx"
import AddExpense from "./pages/AddExpense.jsx"
import Dashboard from "./pages/Dashboard.jsx"
import Expenses from "./pages/Expenses.jsx"
import NotFound from "./pages/NotFound.jsx"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/add" element={<AddExpense />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
