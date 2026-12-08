import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const USERS_URL = "https://jsonplaceholder.typicode.com/users"

function UserCard({ user }) {
  return (
    <li
      style={{
        border: "1px solid var(--border)",
        borderRadius: "8px",
        listStyle: "none",
        padding: "16px",
      }}
    >
      <h2>
        <Link to={`/users/${user.id}`}>{user.name}</Link>
      </h2>
      <p>{user.email}</p>
      <p>City: {user.address.city}</p>
      <p>Company: {user.company.name}</p>
    </li>
  )
}

function Users() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      setLoading(true)
      setError("")

      try {
        const response = await fetch(USERS_URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Users load nahi hue (HTTP ${response.status})`)
        }

        const data = await response.json()
        setUsers(data)
      } catch (fetchError) {
        if (controller.signal.aborted) return
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Users load karte waqt error aaya"
        )
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    fetchUsers()
    return () => controller.abort()
  }, [reloadKey])

  const normalizedSearch = search.trim().toLowerCase()
  const filteredUsers = users.filter((user) => {
    const surname = user.name.trim().split(/\s+/).pop() || ""
    return surname.toLowerCase().includes(normalizedSearch)
  })

  return (
    <main style={{ margin: "0 auto", maxWidth: "900px", padding: "24px" }}>
      <h1>Users</h1>
      <div>
        <label htmlFor="user-search">Search by surname: </label>
        <input
          id="user-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Surname search karein"
        />
        <button
          type="button"
          onClick={() => setReloadKey((key) => key + 1)}
          style={{ marginLeft: "8px" }}
        >
          Reload
        </button>
      </div>

      {loading ? (
        <p style={{ marginTop: "24px" }}>Loading...</p>
      ) : error ? (
        <p role="alert" style={{ color: "red", marginTop: "24px" }}>
          Error: {error}
        </p>
      ) : filteredUsers.length === 0 ? (
        <p style={{ marginTop: "24px" }}>Koi user nahi mila</p>
      ) : (
        <ul
          style={{
            display: "grid",
            gap: "12px",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            margin: "24px 0 0",
            padding: 0,
          }}
        >
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </ul>
      )}
    </main>
  )
}

export default Users
