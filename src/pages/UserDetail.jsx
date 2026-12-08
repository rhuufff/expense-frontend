import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

function UserDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUser() {
      setLoading(true)
      setError("")
      setNotFound(false)

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`,
          { signal: controller.signal }
        )
        if (response.status === 404) {
          setUser(null)
          setNotFound(true)
          return
        }
        if (!response.ok) {
          throw new Error(`User load nahi hua (HTTP ${response.status})`)
        }

        const data = await response.json()
        if (!data || !data.id) {
          setUser(null)
          setNotFound(true)
          return
        }
        setUser(data)
      } catch (fetchError) {
        if (controller.signal.aborted) return
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "User load karte waqt error aaya"
        )
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    fetchUser()
    return () => controller.abort()
  }, [id])

  return (
    <main style={{ margin: "0 auto", maxWidth: "900px", padding: "24px" }}>
      <button type="button" onClick={() => navigate(-1)}>
        Back
      </button>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p role="alert" style={{ color: "red" }}>
          Error: {error}
        </p>
      ) : notFound ? (
        <h1>User nahi mila</h1>
      ) : user ? (
        <section>
          <h1>{user.name}</h1>
          <p>Email: {user.email}</p>
          <p>City: {user.address.city}</p>
          <p>Company: {user.company.name}</p>
        </section>
      ) : null}
    </main>
  )
}

export default UserDetail
