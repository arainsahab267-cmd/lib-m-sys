import { useState } from "react"
import axios from "axios"

function Register({ setStep, setEmail, setOtpType }) {
  const [name, setName] = useState("")
  const [email, setEmailInput] = useState("")
  const [password, setPassword] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setMessage("")
    setLoading(true)

    try {
      await axios.post("http://localhost:9000/api/auth/register", {
        name,
        email,
        password,
      })
      setEmail(email) // email OTP page ko do
      setOtpType("register")
      setStep("otp") // OTP page kholo
    } catch (error) {
      // backend ka message dikhao (jaise: email already exists)
      setMessage(error.response?.data?.message || "server error")
    }

    setLoading(false)
  }

  return (
    <div>
      <h2 className="subtitle">Create Account</h2>
      <p className="text">Naya librarian account banane ke liye details bharo</p>

      {message && <div className="alert error">{message}</div>}

      <form onSubmit={submit}>
        <label>Full Name <span className="req">*</span></label>
        <div className="field">
          <span className="icon">👤</span>
          <input
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <label>Email <span className="req">*</span></label>
        <div className="field">
          <span className="icon">✉️</span>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmailInput(e.target.value)}
            required
          />
        </div>

        <label>Password <span className="req">*</span></label>
        <div className="field">
          <span className="icon">🔒</span>
          <input
            type={showPass ? "text" : "password"}
            placeholder="Kam az kam 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength="6"
            required
          />
          <button
            type="button"
            className="toggle"
            onClick={() => setShowPass(!showPass)}
          >
            {showPass ? "Hide" : "Show"}
          </button>
        </div>

        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Please wait..." : "Register"}
        </button>
      </form>

      <p className="switch">
        Pehle se account hai?{" "}
        <button type="button" className="link" onClick={() => setStep("login")}>
          Login karo
        </button>
      </p>
    </div>
  )
}

export default Register