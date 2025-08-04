"use client"

import { useState, useEffect } from "react"
import { Clock, MapPin, Phone, DollarSign, FileText } from "lucide-react"
import "../css/MyRequests.css"

const PORT_BASE_URLS = import.meta.env.VITE_PORT_BASE_URL
const URL = `${PORT_BASE_URLS}/api/data/getnewrequest`

export default function MyRequests() {
  const [requests, setRequests] = useState([])
  const [filter, setFilter] = useState("all")

  // ✅ GET all requests from backend
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetch(URL)
        if (response.ok) {
          const data = await response.json()
          setRequests(data)
        } else {
          console.error("Failed to fetch requests")
        }
      } catch (error) {
        console.error("Error fetching requests:", error)
      }
    }
    fetchRequests()
  }, [])

  const handleContactAgent = (id) => {
    alert(`Contact Agent for request ID: ${id}`)
  }

  const handleCancelRequest = (id) => {
    if (confirm("Are you sure you want to cancel this request?")) {
      setRequests((prev) =>
        prev.map((req) =>
          req._id === id ? { ...req, status: "Cancelled" } : req
        )
      )
    }
  }

  // ✅ normalize helper
  const normalize = (status) => status?.toLowerCase().replace(/\s+/g, "-")

  // ✅ counts for filters
  const counts = {
    all: requests.length,
    pending: requests.filter((r) => normalize(r.status) === "pending").length,
    "in-progress": requests.filter((r) => normalize(r.status) === "in-progress").length,
    completed: requests.filter((r) => normalize(r.status) === "completed").length,
    cancelled: requests.filter((r) => normalize(r.status) === "cancelled").length,
  }

  // ✅ filter logic
  const filteredRequests = requests.filter((req) => {
    if (filter === "all") return true
    return normalize(req.status) === filter
  })

  return (
    <div className="my-requests">
      <div className="page-header">
        <h1>My Requests</h1>
        <p>आपकी सभी service requests की जानकारी</p>
      </div>

      {/* ✅ filters with counts */}
      <div className="requests-filters">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All ({counts.all})
        </button>
        <button
          className={`filter-btn ${filter === "pending" ? "active" : ""}`}
          onClick={() => setFilter("pending")}
        >
          Pending ({counts.pending})
        </button>
        <button
          className={`filter-btn ${filter === "in-progress" ? "active" : ""}`}
          onClick={() => setFilter("in-progress")}
        >
          In Progress ({counts["in-progress"]})
        </button>
        <button
          className={`filter-btn ${filter === "completed" ? "active" : ""}`}
          onClick={() => setFilter("completed")}
        >
          Completed ({counts.completed})
        </button>
        <button
          className={`filter-btn ${filter === "cancelled" ? "active" : ""}`}
          onClick={() => setFilter("cancelled")}
        >
          Cancelled ({counts.cancelled})
        </button>
      </div>

      <div className="requests-list">
        {filteredRequests.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No requests found</h3>
            <p>
              {filter === "all"
                ? "आपने अभी तक कोई service request नहीं की है।"
                : `No ${filter.replace("-", " ")} requests found.`}
            </p>
          </div>
        ) : (
          filteredRequests.map((request) => (
            <div
              key={request._id}
              className={`request-card ${normalize(request.status)}`}
            >
              <div className="request-header">
                <h3>{request.service}</h3>
                <span className={`status-badge ${normalize(request.status)}`}>
                  {request.status || "Pending"}
                </span>
              </div>

              <div className="request-details">
                <div className="detail-item">
                  <FileText className="detail-icon" />
                  <span>{request.description}</span>
                </div>
                <div className="detail-item">
                  <MapPin className="detail-icon" />
                  <span>
                    From: {request.pickupLocation} → To:{" "}
                    {request.deliveryLocation || "N/A"}
                  </span>
                </div>
                <div className="detail-item">
                  <Clock className="detail-icon" />
                  <span>
                    {request.preferredDate} at {request.preferredTime}
                  </span>
                </div>
                <div className="detail-item">
                  <DollarSign className="detail-icon" />
                  <span>Budget: ₹{request.budget || "N/A"}</span>
                </div>
                <div className="detail-item">
                  <span>Urgency: {request.urgency || "Normal"}</span>
                </div>
              </div>

              {/* ✅ Buttons hide if Completed or Cancelled */}
              {!["completed", "cancelled"].includes(normalize(request.status)) && (
                <div className="request-actions">
                  <button
                    className="btn btn-outline"
                    onClick={() => handleContactAgent(request._id)}
                  >
                    <Phone className="btn-icon" /> Contact Agent
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleCancelRequest(request._id)}
                  >
                    Cancel Request
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
