import "../css/Profile.css";
import { useState, useEffect } from "react";
import { User, Phone, MapPin, Mail, Edit, Save, X } from "lucide-react";
import { toast } from "react-toastify";

const PORT_BASE_URLS = import.meta.env.VITE_PORT_BASE_URL;
const URL = `${PORT_BASE_URLS}/api/account/profile`;

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    phone: "",
    email: "",
    village: "",
    address: "",
    state: "",
    pincode: "",
  });

  // ✅ fetchProfile बाहर define
  const fetchProfile = async () => {
    try {
      const res = await fetch(URL);
      if (res.ok) {
        const data = await res.json();
        const profile = data.profile || data;
        setProfileData(profile);
        setEditData(profile);
      } else if (res.status === 404) {
        console.log("No profile found, create on save");
      }
    } catch (err) {
      console.error("Error fetching profile:", err);
      toast.error("Error fetching profile!");
    }
  };

  // ✅ Mount पर profile fetch
  useEffect(() => {
    fetchProfile();
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(profileData || editData);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData(
      profileData || {
        name: "",
        phone: "",
        email: "",
        village: "",
        address: "",
        state: "",
        pincode: "",
      }
    );
  };

  // ✅ Save -> अगर profileData null है तो POST, वरना PUT
  const handleSave = async () => {
    try {
      let res;
      if (!profileData) {
        // create
        res = await fetch(URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editData),
        });
      } else {
        // update
        res = await fetch(URL, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editData),
        });
      }

      if (res.ok) {
        const updated = await res.json();
        const profile = updated.profile || updated;

        // ✅ पहले local state update
        setProfileData(profile);
        setEditData(profile);
        setIsEditing(false);

        // ✅ फिर backend से fresh data fetch
        fetchProfile();

        toast.success("Profile saved successfully!");
      } else {
        toast.error("Error saving profile!");
      }
    } catch (err) {
      toast.error("Error saving profile!");
    }
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const stats = {
    totalRequests: 12,
    completedRequests: 10,
    totalSpent: 2450,
    memberSince: "January 2024",
  };

  return (
    <div className="profile">
      <div className="page-header">
        <h1>Profile Settings</h1>
        <p>अपनी personal information manage करें</p>
      </div>

      <div className="profile-container">
        <div className="profile-main">
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                <User className="avatar-icon" />
              </div>
              <div className="profile-info">
                <h2>{profileData ? profileData.name : "No Profile Yet"}</h2>
                <p>{profileData ? profileData.phone : ""}</p>
                <div className="member-since">
                  Member since {stats.memberSince}
                </div>
              </div>
              <div className="profile-actions">
                {!isEditing ? (
                  <button className="btn btn-primary" onClick={handleEdit}>
                    <Edit className="btn-icon" />
                    {profileData ? "Edit Profile" : "Create Profile"}
                  </button>
                ) : (
                  <div className="edit-actions">
                    <button className="btn btn-success" onClick={handleSave}>
                      <Save className="btn-icon" />
                      Save
                    </button>
                    <button className="btn btn-outline" onClick={handleCancel}>
                      <X className="btn-icon" />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="profile-form">
                <div className="form-section">
                  <h3>Personal Information</h3>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={editData.name}
                        onChange={handleChange}
                        placeholder="आपका पूरा नाम"
                      />
                    </div>

                    <div className="form-group">
                      <label>Mobile Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={editData.phone}
                        onChange={handleChange}
                        placeholder="Mobile number"
                      />
                    </div>

                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={editData.email}
                        onChange={handleChange}
                        placeholder="Email address"
                      />
                    </div>

                    <div className="form-group">
                      <label>Village/City</label>
                      <select
                        name="village"
                        value={editData.village}
                        onChange={handleChange}
                      >
                        <optgroup label="Darbhanga">
                          <option value="darbhanga-city">Darbhanga City</option>
                          <option value="laheriasarai">Laheriasarai</option>
                          <option value="keoti">Keoti</option>
                          <option value="manigachi">Manigachi</option>
                          <option value="singhwara">Singhwara</option>
                        </optgroup>
                        <optgroup label="Madhubani">
                          <option value="madhubani-city">Madhubani City</option>
                          <option value="jhanjharpur">Jhanjharpur</option>
                          <option value="phulparas">Phulparas</option>
                          <option value="benipatti">Benipatti</option>
                          <option value="khajauli">Khajauli</option>
                        </optgroup>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Address Information</h3>
                  <div className="form-grid">
                    <div className="form-group full-width">
                      <label>Complete Address</label>
                      <textarea
                        name="address"
                        value={editData.address}
                        onChange={handleChange}
                        placeholder="Complete address"
                        rows={3}
                      />
                    </div>

                    <div className="form-group">
                      <label>State</label>
                      <input
                        type="text"
                        name="state"
                        value={editData.state}
                        onChange={handleChange}
                        placeholder="State"
                      />
                    </div>

                    <div className="form-group">
                      <label>PIN Code</label>
                      <input
                        type="text"
                        name="pincode"
                        value={editData.pincode}
                        onChange={handleChange}
                        placeholder="PIN Code"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="profile-sidebar">
          <div className="stats-card">
            <h3>Account Statistics</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">{stats.totalRequests}</div>
                <div className="stat-label">Total Requests</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{stats.completedRequests}</div>
                <div className="stat-label">Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">₹{stats.totalSpent}</div>
                <div className="stat-label">Total Spent</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">96%</div>
                <div className="stat-label">Success Rate</div>
              </div>
            </div>
          </div>

          {profileData && (
            <div className="contact-card">
              <h3>Contact Information</h3>
              <div className="contact-items">
                <div className="contact-item">
                  <Phone className="contact-icon" />
                  <div>
                    <div className="contact-label">Phone</div>
                    <div className="contact-value">{profileData.phone}</div>
                  </div>
                </div>
                <div className="contact-item">
                  <Mail className="contact-icon" />
                  <div>
                    <div className="contact-label">Email</div>
                    <div className="contact-value">{profileData.email}</div>
                  </div>
                </div>
                <div className="contact-item">
                  <MapPin className="contact-icon" />
                  <div>
                    <div className="contact-label">Location</div>
                    <div className="contact-value">
                      {profileData.village
                        ?.replace("-", " ")
                        .replace(/\b\w/g, (l) => l.toUpperCase())}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="help-card">
            <h3>Need Help?</h3>
            <p>अगर आपको कोई problem है तो हमसे contact करें।</p>
            <div className="help-actions">
              <a href="tel:+919876543210" className="btn btn-outline">
                Call Support
              </a>
              <a href="https://wa.me/919876543210" className="btn btn-outline">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
