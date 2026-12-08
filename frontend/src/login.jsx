import { useState } from "react"
import axios from "axios"

function Login({ setStep, setEmail, setOtpType }) {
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
      // email + password sahi hon to backend OTP email par bhej deta hai
      await axios.post("http://localhost:9000/api/auth/login", {
        email,
        password,
      })
      setEmail(email)
      setOtpType("login")
      setStep("otp") // OTP page kholo
    } catch (error) {
      // email kabhi verify nahi hui: register wala OTP bhejo
      if (error.response?.data?.notVerified) {
        try {
          await axios.post("http://localhost:9000/api/auth/resend-otp", {
            email,
            otpType: "register",
          })
          setEmail(email)
          setOtpType("register")
          setStep("otp")
        } catch (err) {
          setMessage(err.response?.data?.message || "server error")
        }
      } else {
        setMessage(error.response?.data?.message || "server error")
      }
    }

    setLoading(false)
  }

  return (
    <div>
      <h2 className="subtitle">Welcome Back!</h2>
      <p className="text">Email aur password daalo, OTP aapki email par aayega</p>

      {message && <div className="alert error">{message}</div>}

      <form onSubmit={submit}>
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
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
          {loading ? "Please wait..." : "Log In"}
        </button>
      </form>

      <p className="switch">
        Naya account chahiye?{" "}
        <button type="button" className="link" onClick={() => setStep("register")}>
          Register karo
        </button>
      </p>
    </div>
  )
}

export default Login