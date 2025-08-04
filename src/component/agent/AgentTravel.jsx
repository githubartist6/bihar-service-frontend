import { useState, useEffect } from "react"
import "../css/AgentTravel.css"

export default function AgentTravel() {
  const [activeTab, setActiveTab] = useState("announce-travel")
  const [travelAnnouncements, setTravelAnnouncements] = useState([])
  const [myTravels, setMyTravels] = useState([])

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

  // ✅ Form state (agentName भी add कर दिया)
  const [newTravel, setNewTravel] = useState({
    agentName: "",
    from: "",
    to: "",
    date: "",
    departureTime: "",
    availableSlots: "",
    services: [],
    vehicleType: "",
    fare: "",
  })

  const locations = [
    { value: "darbhanga-city", label: "Darbhanga City" },
    { value: "madhubani-city", label: "Madhubani City" },
    { value: "rampur", label: "Village Rampur" },
    { value: "shyampur", label: "Village Shyampur" },
  ]

  const serviceOptions = ["Medicine Delivery", "Document Work", "Shopping", "Banking", "Tickets", "Recharge"]

  const handleServiceToggle = (service) => {
    setNewTravel((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
  }

  // ✅ POST: Create new travel (अब agentName भी जाएगा DB में)
  const handleSubmitTravel = async (e) => {
    e.preventDefault()
    const travelData = {
      ...newTravel,
      status: "Active",
      subscribers: 0,
      bookings: 0,
    }

    try {
      const res = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(travelData),
      })

      if (!res.ok) throw new Error("Failed to create travel")

      const savedTravel = await res.json()

      // Update local state
      setMyTravels((prev) => [...prev, savedTravel])
      setTravelAnnouncements((prev) => [savedTravel, ...prev])

      // Reset form
      setNewTravel({
        agentName: "",
        from: "",
        to: "",
        date: "",
        departureTime: "",
        availableSlots: "",
        services: [],
        vehicleType: "",
        fare: "",
      })

      alert("Travel announcement created! Users will be notified.")
    } catch (err) {
      console.error("Error creating travel:", err)
      alert("Error creating travel")
    }
  }

  return (
    <div className="agent-travel-container">
      {/* Header */}
      <div className="travel-header">
        <div className="header-content">
          <div className="header-text">
            <h1>Agent Travel System</h1>
            <p>अपनी travel announce करें और users को notify करें</p>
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

      {/* Tabs */}
      <div className="travel-tabs">
        <button
          className={`tab-button ${activeTab === "announce-travel" ? "active" : ""}`}
          onClick={() => setActiveTab("announce-travel")}
        >
          <span className="tab-icon">➕</span> Announce Travel
        </button>
        <button
          className={`tab-button ${activeTab === "my-travels" ? "active" : ""}`}
          onClick={() => setActiveTab("my-travels")}
        >
          <span className="tab-icon">🚗</span> My Travels
        </button>
      </div>

      <div className="travel-content">
        {/* ----------------- Announce Form ----------------- */}
        {activeTab === "announce-travel" && (
          <div className="announce-card">
            <div className="card-header">
              <h2>नई Travel Announce करें</h2>
            </div>
            <div className="card-content">
              <form onSubmit={handleSubmitTravel} className="travel-form">

                {/* ✅ Agent Name input अब newTravel.agentName में जाएगा */}
                <div className="form-group">
                  <label>Agent Name</label>
                  <input
                    type="text"
                    className="inp"
                    placeholder="Enter agent name"
                    value={newTravel.agentName}
                    onChange={(e) => setNewTravel({ ...newTravel, agentName: e.target.value })}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>From</label>
                    <select
                      value={newTravel.from}
                      onChange={(e) => setNewTravel({ ...newTravel, from: e.target.value })}
                      required
                    >
                      <option value="">Select location</option>
                      {locations.map((loc) => (
                        <option key={loc.value} value={loc.label}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>To</label>
                    <select
                      value={newTravel.to}
                      onChange={(e) => setNewTravel({ ...newTravel, to: e.target.value })}
                      required
                    >
                      <option value="">Select destination</option>
                      {locations.map((loc) => (
                        <option key={loc.value} value={loc.label}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Date</label>
                    <input
                      type="date"
                      className="inp"
                      value={newTravel.date}
                      onChange={(e) => setNewTravel({ ...newTravel, date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Departure Time</label>
                    <input
                      type="time"
                      className="inp"
                      value={newTravel.departureTime}
                      onChange={(e) => setNewTravel({ ...newTravel, departureTime: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Vehicle Type</label>
                    <select
                      value={newTravel.vehicleType}
                      onChange={(e) => setNewTravel({ ...newTravel, vehicleType: e.target.value })}
                      required
                    >
                      <option value="">Select vehicle</option>
                      <option value="Motorcycle">Motorcycle</option>
                      <option value="Car">Car</option>
                      <option value="Auto">Auto Rickshaw</option>
                      <option value="Bicycle">Bicycle</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Available Slots</label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      className="inp"
                      placeholder="Available Slots"
                      value={newTravel.availableSlots}
                      onChange={(e) => setNewTravel({ ...newTravel, availableSlots: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Services Available</label>
                  <div className="service-checkboxes">
                    {serviceOptions.map((service) => (
                      <label
                        key={service}
                        className={`checkbox-label ${newTravel.services.includes(service) ? "active" : ""}`}
                      >
                        <input
                          type="checkbox"
                          checked={newTravel.services.includes(service)}
                          onChange={() => handleServiceToggle(service)}
                        />
                        <span>{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Fare per Service</label>
                  <input
                    type="text"
                    className="inp"
                    placeholder="e.g., ₹50 per service"
                    value={newTravel.fare}
                    onChange={(e) => setNewTravel({ ...newTravel, fare: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="submit-button">
                  <span className="button-icon">➕</span> Announce Travel
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ----------------- My Travels ----------------- */}
        {activeTab === "my-travels" && (
          <div className="my-travels-list">
            {myTravels.map((travel) => (
              <div key={travel._id} className="my-travel-card">
                <div className="my-travel-content">
                  <div className="my-travel-header">
                    <div className="travel-route">
                      <h3>
                        {travel.from} → {travel.to}
                      </h3>
                      <span className="status-badge active">{travel.status}</span>
                    </div>
                    <div className="travel-time">
                      <span className="time-icon">🕐</span>
                      <span>
                        {travel.date} at {travel.departureTime}
                      </span>
                    </div>
                  </div>

                  <div className="my-travel-stats">
                    <div className="stat-item">
                      <span className="stat-icon">🔔</span>
                      <div>
                        <div className="stat-number">{travel.subscribers}</div>
                        <div className="stat-label">Subscribers</div>
                      </div>
                    </div>
                    <div className="stat-item">
                      <span className="stat-icon">✅</span>
                      <div>
                        <div className="stat-number">{travel.bookings}</div>
                        <div className="stat-label">Bookings</div>
                      </div>
                    </div>
                  </div>

                  <div className="my-travel-actions">
                    <button className="action-button edit">Edit Travel</button>
                    <button className="action-button view">View Bookings</button>
                    <button className="action-button cancel">Cancel Travel</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
