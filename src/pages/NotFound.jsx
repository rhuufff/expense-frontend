import { Link } from "react-router-dom"

function NotFound() {
  return (
    <div className="card empty">
      <h1>404</h1>
      <p>Jo page aap dhoondh rahe ho wo exist nahi karta.</p>
      <Link to="/">Home par jao</Link>
    </div>
  )
}

export default NotFound
