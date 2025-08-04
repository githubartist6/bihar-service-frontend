"use client"
import "../css/signup.css"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { MapPin, Eye, EyeOff } from "lucide-react"
import { toast } from "react-toastify"
import { useAuth } from "../store/auth"

const PORT_BASE_URLS = import.meta.env.VITE_PORT_BASE_URL
const URL = `${PORT_BASE_URLS}/api/auth/register`

export default function SignupPage() {
  const navigate = useNavigate()
  const { storeTokenInLS } = useAuth()

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    agreeToTerms: false,
  })

  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})

  // ✅ Password conditions
  const passwordConditions = {
    length: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    lowercase: /[a-z]/.test(formData.password),
    number: /[0-9]/.test(formData.password),
    special: /[@$!%*?&]/.test(formData.password),
  }

  const allConditionsMet = Object.values(passwordConditions).every(Boolean)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    })
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" })
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.username.trim()) newErrors.username = "Username is required"
    if (!/^[0-9]{10}$/.test(formData.phone)) newErrors.phone = "Valid 10-digit number required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Valid email required"
    if (!allConditionsMet) newErrors.password = "Password must meet all conditions"
    if (!formData.agreeToTerms) newErrors.agreeToTerms = "Please agree to terms"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    setIsLoading(true)

    try {
      const { username, email, phone, password } = formData

      const response = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, phone, password }),
      })

      const res_data = await response.json()

      if (response.ok) {
        toast.success("Success! You're now registered.")
        storeTokenInLS(res_data.token)
        setFormData({
          username: "",
          email: "",
          phone: "",
          password: "",
          agreeToTerms: false,
        })
        navigate("/")
      } else {
        toast.error(res_data.extraDetails || res_data.message)
      }
    } catch (error) {
      console.error("Register error:", error)
      toast.error("Something went wrong. Try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-header">
          <Link to="/" className="logo">
            <MapPin className="logo-icon" />
            <span>BiharSeva</span>
          </Link>
          <h1>Create Account</h1>
        </div>

        <form onSubmit={handleSubmit} className="signup-form">
          {errors.general && <div className="error-message general-error">{errors.general}</div>}

          <div className="form-group">
            <label>Username *</label>
            <input 
              type="text" 
              name="username" 
              value={formData.username} 
              onChange={handleChange} 
              placeholder="Enter your username" 
            />
            {errors.username && <span className="error-message">{errors.username}</span>}
          </div>

          <div className="form-group">
            <label>Phone *</label>
            <input 
              type="tel" 
              name="phone" 
              value={formData.phone} 
              onChange={handleChange} 
              maxLength="10" 
              placeholder="Enter 10-digit phone number" 
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              placeholder="Enter your email address" 
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Password *</label>
            <div className="input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a strong password"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="password-toggle">
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.password && <span className="error-message">{errors.password}</span>}

            <ul className="password-conditions">
              <li className={passwordConditions.length ? "active" : ""}>At least 8 characters</li>
              <li className={passwordConditions.uppercase ? "active" : ""}>One uppercase letter</li>
              <li className={passwordConditions.lowercase ? "active" : ""}>One lowercase letter</li>
              <li className={passwordConditions.number ? "active" : ""}>One number</li>
              <li className={passwordConditions.special ? "active" : ""}>One special character (@$!%*?&)</li>
            </ul>
          </div>

          <div className="form-group">
            <label className="checkbox-label">
              <input 
                type="checkbox" 
                name="agreeToTerms" 
                checked={formData.agreeToTerms} 
                onChange={handleChange} 
              />
              <span className="checkmark"></span>I agree to the{" "}
              <Link to="/terms" className="link">Terms & Conditions</Link>{" "}
              and{" "}
              <Link to="/privacy" className="link">Privacy Policy</Link>
            </label>
            {errors.agreeToTerms && <span className="error-message">{errors.agreeToTerms}</span>}
          </div>

          <button 
            type="submit" 
            className="signup-btn" 
            disabled={isLoading || !allConditionsMet || !formData.agreeToTerms}
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  )
}
