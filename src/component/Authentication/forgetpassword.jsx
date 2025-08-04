"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { User, Phone, Lock } from "lucide-react"
import "../css/forgetpassword.css"

export default function ForgetPassword() {
  const [formData, setFormData] = useState({
    username: "",
    phone: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
    setError("")
    setSuccess("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.username.trim() && !formData.phone.trim()) {
      setError("Please enter either Username or Mobile Number")
      return
    }

    setIsLoading(true)

    try {
      // TODO: Backend API call -> /api/auth/forgot-password
      // Example Body: { username: formData.username, phone: formData.phone }

      await new Promise((resolve) => setTimeout(resolve, 2000)) // simulate API

      setSuccess("OTP sent successfully! Please check your phone/email.")
    } catch (err) {
      setError("Failed to send reset request. Try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="forget-page">
      <div className="forget-container">
        <div className="forget-header">
          <Lock className="icon" />
          <h1>Forgot Password</h1>
          <p>Enter your Username or Mobile Number to reset password</p>
        </div>

        <form onSubmit={handleSubmit} className="forget-form">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <div className="input-wrapper">
              {/* <User className="input-icon" /> */}
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="phone">Mobile Number</label>
            <div className="input-wrapper">
              {/* <Phone className="input-icon" /> */}
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your mobile number"
                maxLength="10"
              />
            </div>
          </div>

          <button type="submit" className="forget-btn" disabled={isLoading}>
            {isLoading ? "Sending..." : "Send OTP / Reset Link"}
          </button>
        </form>

        <div className="forget-footer">
          <p>
            Remember your password?{" "}
            <Link to="/login" className="login-link">
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
