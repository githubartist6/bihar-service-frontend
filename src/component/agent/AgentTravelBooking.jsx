import { useState, useEffect } from "react"
import "../css/AgentTravel.css"
import { toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

export default function AgentTravelBooking() {
  const [travelAnnouncements, setTravelAnnouncements] = useState([])

  const PORT_BASE_URLS = import.meta.env.VITE_PORT_BASE_URL
  const URL = `${PORT_BASE_URLS}/api/agenttravels/travel`

  // ✅ GET: Fetch all travels
  const fetchTravels = async () => {
    try {
      const res = await fetch(URL)
      const data = await res.json()
      setTravelAnnouncements(data)
    } catch (err) {
      console.error("Error fetching travels:", err)
    }
  }

  useEffect(() => {
    fetchTravels()
  }, [])

  // ✅ Local subscribe with toast
  const handleSubscribe = (travelId) => {
    setTravelAnnouncements((prev) =>
      prev.map((travel) =>
        travel._id === travelId ? { ...travel, subscribers: travel.subscribers + 1 } : travel
      ),
    )
    toast.success("आपको इस travel के लिए notifications मिलेंगे! 🚗")
  }

  return (
    <div className="agent-travel-container">
      {/* Header */}
      <div className="travel-header">
        <div className="header-content">
          <div className="header-text">
            <h1>Agent Travel System</h1>
            <p>सभी agents के active travels देखें</p>
          </div>
          <div className="header-stats">
            <div className="stat-cards">
              <div className="stat-icon">🚗</div>
              <div>
                <div className="stat-number">{travelAnnouncements.length}</div>
                <div className="stat-label">Active Travels</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div>
                <div className="stat-number">
                  {travelAnnouncements.reduce((sum, t) => sum + (t.subscribers || 0), 0)}
                </div>
                <div className="stat-label">Total Subscribers</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ----------------- All Travels ----------------- */}
      <div className="travels-grid">
        {travelAnnouncements.map((travel) => (
          <div key={travel._id} className="travel-card">
            <div className="travel-card-content">
              <div className="travel-header-info">
                <div className="agent-info">
                  <h3>{travel.agentName}</h3>
                  <span className="status-badge active">{travel.status}</span>
                </div>
                <div className="vehicle-info">
                  <span className="vehicle-icon">🚗</span>
                  <span>{travel.vehicleType}</span>
                </div>
              </div>

              <div className="route-info">
                <div className="route">
                  <span className="route-icon from">📍</span>
                  <span className="location">{travel.from}</span>
                  <div className="route-line"></div>
                  <span className="route-icon to">📍</span>
                  <span className="location">{travel.to}</span>
                </div>
              </div>

              <div className="travel-details">
                <div className="detail-item">
                  <span className="detail-icon">🕐</span>
                  <span>
                    {travel.date} at {travel.departureTime}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-icon">👥</span>
                  <span>{travel.availableSlots} slots available</span>
                </div>
              </div>

              <div className="services-list">
                <h4>Available Services:</h4>
                <div className="services-tags">
                  {travel.services.map((service, index) => (
                    <span key={index} className="service-tag">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="travel-footer">
                <div className="fare-info">
                  <span className="fare">{travel.fare}</span>
                </div>
                <div className="travel-actions">
                  <div className="subscribers-count">
                    <span className="bell-icon">🔔</span>
                    <span>{travel.subscribers} subscribers</span>
                  </div>
                  <button
                    className="subscribe-button"
                    onClick={() => handleSubscribe(travel._id)}
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
