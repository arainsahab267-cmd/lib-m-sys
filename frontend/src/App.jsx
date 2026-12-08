import { useState } from "react"
import Login from "./Login.jsx"
import Register from "./Register.jsx"
import VerifyOtp from "./VerifyOtp.jsx"
import Character from "./Character.jsx"
import "./App.css"
import Book from "./pages/librarian/Book.jsx"
import AddBook from "./pages/librarian/AddBook.jsx"
import EditBook from "./pages/librarian/EditBook.jsx"


function App() {
  const [step, setStep] = useState("login") // login, register ya otp
  const [email, setEmail] = useState("")
  const [otpType, setOtpType] = useState("register") // register ya login

  return (
    <div className="page">
      {/* peeche udte hue gol bubbles */}
      <span className="bubble"></span>
      <span className="bubble"></span>
      <span className="bubble"></span>
      <span className="bubble"></span>

      {/* left side: heading + character */}
      <div className="hero">
        <h1>
          Library <span>Management</span>
        </h1>
        <p>Librarian Portal</p>
        <Character />
      </div>

      {/* right side: form card */}
      <div className="card">
        {step === "login" && (
          <Login setStep={setStep} setEmail={setEmail} setOtpType={setOtpType} />
        )}
        {step === "register" && (
          <Register setStep={setStep} setEmail={setEmail} setOtpType={setOtpType} />
        )}
        {step === "otp" && (
          <VerifyOtp email={email} otpType={otpType} setStep={setStep} />
        )}
      </div>
    </div>
  )
}

export default App