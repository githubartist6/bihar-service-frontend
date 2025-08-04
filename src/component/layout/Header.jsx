import "../css/Header.css"
import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { MapPin, Menu, X } from "lucide-react"
import { useAuth } from "../store/auth";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn } = useAuth();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <MapPin className="logo-icon" />
            <h1 className="logo"><Link to="/" style={{ color: "white" }}>BiharSeva</Link></h1>
            <span className="location-tag">Darbhanga • Madhubani</span>
          </div>

          <nav className={`nav ${isMenuOpen ? "nav-open" : ""}`}>
            <Link
              to="/" className="nav-link"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              Home
            </Link>
            <Link
              to="/about" className="nav-link"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              About
            </Link>
            <Link
              to="/contact" className="nav-link"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              Contact
            </Link>
            <Link
              to="/services" className="nav-link"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              Services
            </Link>
            <Link
              to="/travel-booking" className="nav-link"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              All travels
            </Link>
            <Link
              to="/sidebar" className="nav-link"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              Dashboard
            </Link>
            <Link
              to="/agent" className="nav-link"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              Agent
            </Link>
            {/* <Link
            to="/user-dashboard" className="nav-link"
             onClick={() => setIsMenuOpen(!isMenuOpen)}
             >
              Dashboard
            </Link> */}
          </nav>

          {/* <Link
            to="/user-dashboard"
            className="glass-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            Service Book करें
          </Link> */}

          {isLoggedIn ? (
              <Link to="/logout" className="glass-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>Logout</Link>
          ) : (
            <>
                <Link to="/login" className="glass-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>Login</Link>
            </>
          )}


          <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}