import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/profile.css";

function Profile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "Traveler",
    email: "traveler@travelverse.com",
    phone: "+91 98765 43210",
    city: "Chennai",
    country: "India",
    passport: "N9482XXX",
    gender: "Male",
    dob: "2003-08-12",
    travelerType: "Solo Traveler",
    seatPreference: "Window",
    mealPreference: "Veg",
    hotelPreference: "4 Star",
  });

  useEffect(() => {
    const isLoggedIn =
      localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    const storedUserName =
      localStorage.getItem("userName") || "Traveler";

    const savedProfile = localStorage.getItem(
      "travelverseProfile"
    );

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    } else {
      setProfile((prev) => ({
        ...prev,
        fullName: storedUserName,
        email: `${storedUserName
          .toLowerCase()
          .replace(/\s+/g, "")}@travelverse.com`,
      }));
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    localStorage.setItem(
      "travelverseProfile",
      JSON.stringify(profile)
    );
    setIsEditing(false);
    alert("Profile updated successfully ✨");
  };

  const userInitial =
    profile.fullName?.charAt(0)?.toUpperCase() || "T";

  return (
    <>
      <Navbar />

      <main className="profile-page">
        <div className="profile-shell">
          {/* ================= TOP HEADER ================= */}
          <section className="profile-topbar">
            <div className="profile-topbar-left">
              <div className="profile-avatar-lg">
                {userInitial}
              </div>

              <div className="profile-user-meta">
                <span className="profile-chip">
                  TravelVerse Account
                </span>
                <h1>{profile.fullName}</h1>
                <p>
                  Manage your personal details,
                  travel preferences, saved
                  traveler information and account
                  settings from one place.
                </p>

                <div className="profile-mini-tags">
                  <span>{profile.city}</span>
                  <span>{profile.country}</span>
                  <span>{profile.travelerType}</span>
                </div>
              </div>
            </div>

            <div className="profile-topbar-right">
              <div className="profile-quick-card">
                <span className="quick-card-label">
                  Membership
                </span>
                <h3>Gold Member</h3>
                <p>
                  Priority support, premium deals
                  and faster booking assistance.
                </p>
                <button>View Benefits</button>
              </div>
            </div>
          </section>

          {/* ================= STATS ================= */}
          <section className="profile-stats-grid">
            <div className="profile-stat-card">
              <div className="stat-icon blue">✈️</div>
              <div>
                <h3>12</h3>
                <p>Total Bookings</p>
              </div>
            </div>

            <div className="profile-stat-card">
              <div className="stat-icon green">🏨</div>
              <div>
                <h3>7</h3>
                <p>Hotel Stays</p>
              </div>
            </div>

            <div className="profile-stat-card">
              <div className="stat-icon orange">🎁</div>
              <div>
                <h3>₹8,450</h3>
                <p>Offer Savings</p>
              </div>
            </div>

            <div className="profile-stat-card dark">
              <div>
                <h3>2</h3>
                <p>Upcoming Trips</p>
              </div>
            </div>
          </section>

          {/* ================= MAIN GRID ================= */}
          <section className="profile-main-grid">
            {/* LEFT */}
            <div className="profile-left-column">
              {/* PERSONAL DETAILS */}
              <div className="profile-card">
                <div className="profile-card-header">
                  <div>
                    <span className="section-chip">
                      Personal Details
                    </span>
                    <h2>Basic profile information</h2>
                    <p>
                      Keep your contact and identity
                      information updated for a faster
                      booking experience.
                    </p>
                  </div>

                  {!isEditing ? (
                    <button
                      className="profile-btn secondary"
                      onClick={() =>
                        setIsEditing(true)
                      }
                    >
                      Edit Profile
                    </button>
                  ) : (
                    <button
                      className="profile-btn primary"
                      onClick={handleSave}
                    >
                      Save Changes
                    </button>
                  )}
                </div>

                <div className="profile-form-grid">
                  <div className="profile-field">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={profile.fullName}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="profile-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={profile.email}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="profile-field">
                    <label>Phone Number</label>
                    <input
                      type="text"
                      name="phone"
                      value={profile.phone}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="profile-field">
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      name="dob"
                      value={profile.dob}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="profile-field">
                    <label>Gender</label>
                    <select
                      name="gender"
                      value={profile.gender}
                      onChange={handleChange}
                      disabled={!isEditing}
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="profile-field">
                    <label>Passport ID</label>
                    <input
                      type="text"
                      name="passport"
                      value={profile.passport}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="profile-field">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={profile.city}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="profile-field">
                    <label>Country</label>
                    <input
                      type="text"
                      name="country"
                      value={profile.country}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </div>

              {/* PREFERENCES */}
              <div className="profile-card">
                <div className="profile-card-header no-action">
                  <div>
                    <span className="section-chip">
                      Travel Preferences
                    </span>
                    <h2>Your booking preferences</h2>
                    <p>
                      Save your common travel choices
                      for faster flight and hotel
                      bookings.
                    </p>
                  </div>
                </div>

                <div className="profile-form-grid">
                  <div className="profile-field">
                    <label>Traveler Type</label>
                    <select
                      name="travelerType"
                      value={profile.travelerType}
                      onChange={handleChange}
                      disabled={!isEditing}
                    >
                      <option>Solo Traveler</option>
                      <option>Couple</option>
                      <option>Family</option>
                      <option>Business Traveler</option>
                    </select>
                  </div>

                  <div className="profile-field">
                    <label>Seat Preference</label>
                    <select
                      name="seatPreference"
                      value={profile.seatPreference}
                      onChange={handleChange}
                      disabled={!isEditing}
                    >
                      <option>Window</option>
                      <option>Aisle</option>
                      <option>Middle</option>
                    </select>
                  </div>

                  <div className="profile-field">
                    <label>Meal Preference</label>
                    <select
                      name="mealPreference"
                      value={profile.mealPreference}
                      onChange={handleChange}
                      disabled={!isEditing}
                    >
                      <option>Veg</option>
                      <option>Non-Veg</option>
                      <option>Vegan</option>
                      <option>Jain Meal</option>
                    </select>
                  </div>

                  <div className="profile-field">
                    <label>Hotel Preference</label>
                    <select
                      name="hotelPreference"
                      value={profile.hotelPreference}
                      onChange={handleChange}
                      disabled={!isEditing}
                    >
                      <option>3 Star</option>
                      <option>4 Star</option>
                      <option>5 Star</option>
                      <option>Luxury Resort</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* SAVED TRAVELER */}
              <div className="profile-card">
                <div className="profile-card-header no-action">
                  <div>
                    <span className="section-chip">
                      Saved Traveler Summary
                    </span>
                    <h2>Quick traveler details</h2>
                    <p>
                      These details can be reused
                      while booking flights, hotels
                      and holiday packages.
                    </p>
                  </div>
                </div>

                <div className="traveler-summary-grid">
                  <div className="traveler-summary-card">
                    <h4>Main Traveler</h4>
                    <p>{profile.fullName}</p>
                    <span>
                      {profile.gender} •{" "}
                      {profile.country}
                    </span>
                  </div>

                  <div className="traveler-summary-card">
                    <h4>Passport</h4>
                    <p>{profile.passport}</p>
                    <span>
                      Saved for international
                      bookings
                    </span>
                  </div>

                  <div className="traveler-summary-card">
                    <h4>Contact</h4>
                    <p>{profile.phone}</p>
                    <span>{profile.email}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <aside className="profile-right-column">
              <div className="profile-side-card premium">
                <span className="section-chip dark-chip">
                  Membership Snapshot
                </span>
                <h3>TravelVerse Gold</h3>
                <p>
                  Enjoy priority support, special
                  member discounts and a smoother
                  booking experience.
                </p>

                <div className="side-info-list">
                  <div>
                    <span>Reward Points</span>
                    <strong>12,480</strong>
                  </div>
                  <div>
                    <span>Tier Status</span>
                    <strong>Gold</strong>
                  </div>
                  <div>
                    <span>Renewal</span>
                    <strong>Dec 2026</strong>
                  </div>
                </div>
              </div>

              <div className="profile-side-card">
                <span className="section-chip">
                  Travel Snapshot
                </span>
                <h3>Recent travel activity</h3>

                <div className="side-info-list">
                  <div>
                    <span>Flights Booked</span>
                    <strong>5</strong>
                  </div>
                  <div>
                    <span>Hotel Stays</span>
                    <strong>7</strong>
                  </div>
                  <div>
                    <span>Upcoming Trips</span>
                    <strong>2</strong>
                  </div>
                  <div>
                    <span>Total Savings</span>
                    <strong>₹8,450</strong>
                  </div>
                </div>
              </div>

              <div className="profile-side-card">
                <span className="section-chip">
                  Account Actions
                </span>
                <h3>Quick account tools</h3>

                <ul className="profile-action-list">
                  <li>Manage saved travelers</li>
                  <li>Download invoices</li>
                  <li>View booking history</li>
                  <li>Change password</li>
                  <li>Notification preferences</li>
                </ul>

                <button className="profile-btn primary full-width">
                  Open My Trips
                </button>
              </div>
            </aside>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Profile;