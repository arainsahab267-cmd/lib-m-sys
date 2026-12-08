
import { useState, useEffect } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function VerifyOtp({ email, otpType, setStep }) {
  const [otp, setOtp] = useState("")
  const [message, setMessage] = useState("")
  const [isError, setIsError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [verified, setVerified] = useState(false)

  const navigate = useNavigate()

  // verify hote hi 3 second baad dashboard par bhejo
  useEffect(() => {
    if (verified && otpType === "login") {
      const timer = setTimeout(() => {
        navigate("/lib-dashboard")
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [verified, otpType, navigate])

  // otp check karo
  const verify = async (e) => {
    e.preventDefault()
    setMessage("")
    setLoading(true)

    try {
      await axios.post("http://localhost:9000/api/auth/verify-otp", {
        email,
        otp,
        otpType,
      })
      setVerified(true)
    } catch (error) {
      setMessage(error.response?.data?.message || "server error")
      setIsError(true)
    }

    setLoading(false)
  }

  // otp dobara mangwao
  const resend = async () => {
    try {
      const res = await axios.post("http://localhost:9000/api/auth/resend-otp", {
        email,
        otpType,
      })
      setMessage(res.data.message)
      setIsError(false)
    } catch (error) {
      setMessage(error.response?.data?.message || "server error")
      setIsError(true)
    }
  }

  // verify ho gayi to success screen dikhao
  if (verified) {
    return (
      <div className="center">
        <div className="tick">✓</div>
        <h2 className="subtitle">
          {otpType === "login" ? "Login Successful!" : "Email Verified!"}
        </h2>
        <p className="text">
          Aapko 3 second mein Dashboard par bheja ja raha hai...
        </p>
        <button
          className="btn"
          onClick={() => navigate("/lib-dashboard")}
        >
          Abhi Jao
        </button>
      </div>
    )
  }

  return (
    <div>
      <h2 className="subtitle">
        {otpType === "login" ? "Login Verification" : "Verify Your Email"}
      </h2>
      <p className="text">
        6 digit ka OTP is email par bheja gaya hai:
        <br />
        <b>{email}</b>
      </p>

      {message && (
        <div className={isError ? "alert error" : "alert success"}>{message}</div>
      )}

      <form onSubmit={verify}>
        <input
          className="otp-input"
          placeholder="000000"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          maxLength="6"
          inputMode="numeric"
          required
        />

        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Checking..." : "Verify OTP"}
        </button>
      </form>

      <div className="links">
        <button type="button" className="link" onClick={resend}>
          Resend OTP
        </button>
        <button type="button" className="link" onClick={() => setStep("login")}>
          Back
        </button>
      </div>
    </div>
  )
}

export default VerifyOtp
