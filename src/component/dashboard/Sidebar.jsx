"use client";

import { useState, useEffect } from "react";
import {
  MapPin,
  Plus,
  Package,
  CreditCard,
  User,
  X,
  Menu,
} from "lucide-react";
import "../css/Sidebar.css";

import NewRequest from "./NewRequest";
import MyRequests from "./MyRequests";
import Payments from "./Payments";
import Profile from "./Profile";

export default function Sidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("activeTab") || "new-request";
  });

  useEffect(() => {
    localStorage.setItem("activeTab", activeTab);
  }, [activeTab]);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  const menuItems = [
    {
      id: "new-request",
      label: "New Request",
      icon: <Plus className="menu-icon" />,
      description: "नई service book करें",
    },
    {
      id: "my-requests",
      label: "My Requests",
      icon: <Package className="menu-icon" />,
      description: "आपकी सभी requests",
    },
    {
      id: "payments",
      label: "Payments",
      icon: <CreditCard className="menu-icon" />,
      description: "Payment history",
    },
    {
      id: "profile",
      label: "Profile",
      icon: <User className="menu-icon" />,
      description: "Account settings",
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "new-request":
        return <NewRequest />;
      case "my-requests":
        return <MyRequests />;
      case "payments":
        return <Payments />;
      case "profile":
        return <Profile />;
      default:
        return <NewRequest />;
    }
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button className="mobile-menu-button" onClick={() => setSidebarOpen(true)}>
        <Menu />
      </button>

      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>
      )}

      <div className="dashboard-container">
        <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
          <div className="sidebar-header">
            <div className="sidebar-logo">
              <MapPin className="logo-icon" />
              <div>
                <h2>Dashboard</h2>
                <p>Service Panel</p>
              </div>
            </div>
            <button className="sidebar-close" onClick={() => setSidebarOpen(false)}>
              <X />
            </button>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-section">
              <h3>Main Menu</h3>
              <ul className="nav-list">
                {menuItems.map((item) => (
                  <li key={item.id}>
                    <button
                      className={`nav-button ${activeTab === item.id ? "active" : ""}`}
                      onClick={() => handleTabClick(item.id)}
                    >
                      {item.icon}
                      <div className="nav-content">
                        <span className="nav-label">{item.label}</span>
                        <span className="nav-description">{item.description}</span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nav-section">
              <div className="help-card">
                <h4>Need Help?</h4>
                <p>हमारी customer support team आपकी मदद के लिए तैयार है।</p>
                <a href="tel:+919876543210" className="help-button">
                  Call Support
                </a>
              </div>
            </div>
          </nav>
        </aside>

        <main className="content-section">{renderContent()}</main>
      </div>
    </>
  );
}
