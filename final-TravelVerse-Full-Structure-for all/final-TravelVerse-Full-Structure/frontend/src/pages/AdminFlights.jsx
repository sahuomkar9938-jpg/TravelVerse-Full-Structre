import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getFlights,
  createFlight,
  updateFlight,
  deleteFlight,
} from "../services/flightService";



const createEmptyForm = () => ({
  id: "",
  airline: "",
  flightNumber: "",
  from: "",
  to: "",
  departureDate: "",
  departureTime: "",
  arrivalTime: "",
  duration: "",
  classType: "",
  baggage: "",
  seats: "",
  price: "",
  taxes: "",
  status: "Active",
  featured: false,
});

function AdminFlights() {
  const navigate = useNavigate();

  const [adminName, setAdminName] = useState("TravelVerse Admin");
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingFlightId, setEditingFlightId] = useState(null);
  const [formData, setFormData] = useState(createEmptyForm());
  const [formError, setFormError] = useState("");

  useEffect(() => {

  const isAdminLoggedIn =
    localStorage.getItem("adminLoggedIn") === "true";

  if (!isAdminLoggedIn) {
    navigate("/admin-login");
    return;
  }

  const adminUser = JSON.parse(
    localStorage.getItem("adminUser") || "{}"
);

setAdminName(
    adminUser.name || "TravelVerse Admin"
);

loadFlights();

}, [navigate]);

const loadFlights = async () => {

  try {

    const data = await getFlights();

    setFlights(data);

  } catch (err) {

    console.error(err);

  } finally {

    setLoading(false);

  }

};

  const stats = useMemo(() => {
    const totalFlights = flights.length;
    const activeFlights = flights.filter(
      (flight) => flight.status === "Active"
    ).length;
    const avgFare =
      flights.length > 0
        ? Math.round(
            flights.reduce(
              (sum, flight) => sum + Number(flight.price || 0),
              0
            ) / flights.length
          )
        : 0;

    return {
      totalFlights,
      activeFlights,
      avgFare,
    };
  }, [flights]);

  const filteredFlights = useMemo(() => {
    return flights.filter((flight) => {
      const query = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !query ||
        flight.airline?.toLowerCase().includes(query) ||
        flight.flightNumber?.toLowerCase().includes(query) ||
       flight.fromCity?.toLowerCase().includes(query) ||
        flight.toCity?.toLowerCase().includes(query) ||
        flight.classType?.toLowerCase().includes(query);

      const matchesStatus =
        selectedStatus === "All" ||
        flight.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [flights, searchTerm, selectedStatus]);

  const resetForm = () => {
    setFormData(createEmptyForm());
    setEditingFlightId(null);
    setFormError("");
    setShowForm(false);
  };

  const openAddForm = () => {
    setEditingFlightId(null);
    setFormData(createEmptyForm());
    setFormError("");
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openEditForm = (flight) => {
    setEditingFlightId(flight.id);
    setFormData({ ...flight });
    setFormError("");
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (formError) setFormError("");
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.airline.trim() ||
    !formData.flightNumber.trim() ||
    !formData.from.trim() ||
    !formData.to.trim() ||
    !formData.departureDate ||
    !formData.departureTime ||
    !formData.arrivalTime ||
    !formData.price
  ) {
    setFormError(
      "Please fill airline, flight number, route, departure date, timings and fare."
    );
    return;
  }

  try {

    const payload = {
      airline: formData.airline.trim(),
      flightNumber: formData.flightNumber.trim(),
      fromCity: formData.from.trim(),
      toCity: formData.to.trim(),
      departureDate: formData.departureDate,
      departureTime: formData.departureTime,
      arrivalTime: formData.arrivalTime,
      duration: formData.duration.trim(),
      classType: formData.classType.trim(),
      baggage: formData.baggage.trim(),
      seats: Number(formData.seats),
      price: Number(formData.price),
      taxes: Number(formData.taxes),
      status: formData.status,
      featured: formData.featured,
    };

    if (editingFlightId) {

      await updateFlight(
        editingFlightId,
        payload
      );

    } else {

      await createFlight(payload);

    }

    await loadFlights();

    resetForm();

  } catch (err) {

    console.error(err);

    setFormError(
      "Unable to save flight."
    );

  }

};

   

 const handleDelete = async (flightId) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this flight?"
  );

  if (!confirmDelete) return;

  try {

    await deleteFlight(flightId);

    await loadFlights();

    if (editingFlightId === flightId) {
      resetForm();
    }

  } catch (err) {

    console.error(err);

    alert("Unable to delete flight.");

  }

};

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminUser");
    navigate("/admin-login");
  };

  if (loading) {
    return (
      <div style={pageStyle}>
        <div style={loadingCardStyle}>Loading Admin Flights...</div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={shellStyle}>
        {/* SIDEBAR */}
        <aside style={sidebarStyle}>
          <div>
            <div style={brandStyle}>
              <div style={brandIconStyle}>✈</div>
              <div>
                <h2 style={{ margin: 0, fontSize: "28px" }}>
                  TravelVerse
                </h2>
                <p style={sidebarSubText}>Admin Control Panel</p>
              </div>
            </div>

            <div style={profileBoxStyle}>
              <div style={avatarStyle}>A</div>
              <div>
                <h4 style={{ margin: "0 0 4px" }}>{adminName}</h4>
                <p style={sidebarSubText}>Super Admin</p>
              </div>
            </div>

            <div style={navListStyle}>
              <button
                style={sidebarButtonStyle}
                onClick={() => navigate("/admin-dashboard")}
              >
                Dashboard
              </button>

              <button
                style={sidebarButtonStyle}
                onClick={() => navigate("/admin-hotels")}
              >
                Manage Hotels
              </button>

              <button style={sidebarButtonActiveStyle}>
                Manage Flights
              </button>

              <button
                style={sidebarButtonStyle}
                onClick={() => navigate("/admin-packages")}
              >
                Manage Packages
              </button>

              <button
                style={sidebarButtonStyle}
                onClick={() => navigate("/admin-bookings")}
              >
                Manage Bookings
              </button>
            </div>
          </div>

          <div style={{ marginTop: "auto" }}>
            <button
              style={viewSiteBtnStyle}
              onClick={() => navigate("/")}
            >
              View Public Website
            </button>

            <button
              style={logoutBtnStyle}
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </aside>

        {/* MAIN */}
        <main style={mainStyle}>
          <section style={topCardStyle}>
            <div>
              <span style={chipStyle}>TravelVerse Flights Admin</span>
              <h1 style={mainTitleStyle}>
                Flight Inventory Management
              </h1>
              <p style={mainTextStyle}>
                Add, edit and manage flights with route details, timings,
                baggage, class type, seat availability, fare and status.
              </p>
            </div>

            <button style={primaryBtn} onClick={openAddForm}>
              + Add New Flight
            </button>
          </section>

          <section style={statsGridStyle}>
            <div style={{ ...statCardStyle, background: "#2563eb", color: "#fff" }}>
              <span>Total Flights</span>
              <h3 style={statNumberStyle}>{stats.totalFlights}</h3>
              <p style={statTextLight}>Flights currently listed in admin inventory</p>
            </div>

            <div style={{ ...statCardStyle, background: "#111827", color: "#fff" }}>
              <span>Active Flights</span>
              <h3 style={statNumberStyle}>{stats.activeFlights}</h3>
              <p style={statTextLight}>Flights available for customers to book</p>
            </div>

            <div style={{ ...statCardStyle, background: "#059669", color: "#fff" }}>
              <span>Average Fare</span>
              <h3 style={statNumberStyle}>₹{stats.avgFare}</h3>
              <p style={statTextLight}>Average fare across current flights</p>
            </div>
          </section>

          {showForm && (
            <section style={cardStyle}>
              <div style={cardHeaderStyle}>
                <div>
                  <span style={chipStyle}>
                    {editingFlightId ? "Edit Flight" : "Add Flight"}
                  </span>
                  <h2 style={sectionTitleStyle}>
                    {editingFlightId
                      ? "Update flight details"
                      : "Create a new flight listing"}
                  </h2>
                  <p style={sectionTextStyle}>
                    Fill all important flight information below.
                  </p>
                </div>

                <button style={secondaryBtn} onClick={resetForm}>
                  Close
                </button>
              </div>

              {formError && (
                <div style={errorBoxStyle}>{formError}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={formGridStyle}>
                  <input name="airline" placeholder="Airline" value={formData.airline} onChange={handleChange} style={inputStyle} />
                  <input name="flightNumber" placeholder="Flight Number" value={formData.flightNumber} onChange={handleChange} style={inputStyle} />
                  <input name="from" placeholder="From" value={formData.from} onChange={handleChange} style={inputStyle} />
                  <input name="to" placeholder="To" value={formData.to} onChange={handleChange} style={inputStyle} />
                  <input name="departureDate" type="date" value={formData.departureDate} onChange={handleChange} style={inputStyle} />
                  <input name="departureTime" type="time" value={formData.departureTime} onChange={handleChange} style={inputStyle} />
                  <input name="arrivalTime" type="time" value={formData.arrivalTime} onChange={handleChange} style={inputStyle} />
                  <input name="duration" placeholder="Duration (e.g. 2h 15m)" value={formData.duration} onChange={handleChange} style={inputStyle} />
                  <input name="classType" placeholder="Class Type" value={formData.classType} onChange={handleChange} style={inputStyle} />
                  <input name="baggage" placeholder="Baggage" value={formData.baggage} onChange={handleChange} style={inputStyle} />
                  <input name="seats" type="number" placeholder="Available Seats" value={formData.seats} onChange={handleChange} style={inputStyle} />
                  <input name="price" type="number" placeholder="Fare" value={formData.price} onChange={handleChange} style={inputStyle} />
                  <input name="taxes" type="number" placeholder="Taxes" value={formData.taxes} onChange={handleChange} style={inputStyle} />

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    style={inputStyle}
                  >
                    <option value="Active">Active</option>
                    <option value="Paused">Paused</option>
                    <option value="Sold Out">Sold Out</option>
                  </select>
                </div>

                <label style={checkboxLabelStyle}>
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                  />
                  Featured Flight
                </label>

                <div style={formActionStyle}>
                  <button type="button" style={secondaryBtn} onClick={resetForm}>
                    Cancel
                  </button>
                  <button type="submit" style={primaryBtn}>
                    {editingFlightId ? "Update Flight" : "Save Flight"}
                  </button>
                </div>
              </form>
            </section>
          )}

          <section style={cardStyle}>
            <div style={cardHeaderStyle}>
              <div>
                <span style={chipStyle}>Flight Records</span>
                <h2 style={sectionTitleStyle}>Search and manage flights</h2>
                <p style={sectionTextStyle}>
                  Filter by airline, route, flight number or class type.
                </p>
              </div>
            </div>

            <div style={filterGridStyle}>
              <input
                type="text"
                placeholder="Search by airline, route, flight number or class..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={inputStyle}
              />

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                style={inputStyle}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
                <option value="Sold Out">Sold Out</option>
              </select>
            </div>
          </section>

          <section style={cardsGridStyle}>
            {filteredFlights.length === 0 ? (
              <div style={emptyStateStyle}>
                <h3 style={{ margin: "0 0 8px" }}>No flights found</h3>
                <p style={{ margin: 0, color: "#6b7280" }}>
                  Try another search or add a new flight.
                </p>
              </div>
            ) : (
              filteredFlights.map((flight) => (
                <div key={flight.id} style={recordCardStyle}>
                  <div style={recordTopStyle}>
                    <div>
                      <div style={recordBadgeRowStyle}>
                        <span style={darkBadgeStyle}>{flight.id}</span>
                        {flight.featured && (
                          <span style={goldBadgeStyle}>Featured</span>
                        )}
                      </div>
                      <h3 style={recordTitleStyle}>
                        {flight.airline} • {flight.flightNumber}
                      </h3>
                      <p style={recordSubtitleStyle}>
                       {flight.fromCity} → {flight.toCity}
                      </p>
                    </div>

                    <div
                      style={{
                        ...statusBadgeStyle,
                        background:
                          flight.status === "Active"
                            ? "#dcfce7"
                            : flight.status === "Paused"
                            ? "#fef3c7"
                            : "#fee2e2",
                        color:
                          flight.status === "Active"
                            ? "#166534"
                            : flight.status === "Paused"
                            ? "#92400e"
                            : "#b91c1c",
                      }}
                    >
                      {flight.status}
                    </div>
                  </div>

                  <div style={infoGridThreeStyle}>
                    <InfoBox label="Fare" value={`₹${flight.price}`} />
                    <InfoBox label="Taxes" value={`₹${flight.taxes}`} />
                    <InfoBox label="Seats" value={flight.seats} />
                  </div>

                  <div style={infoGridTwoStyle}>
                    <InfoBox label="Departure Date" value={flight.departureDate || "-"} />
                    <InfoBox label="Departure Time" value={flight.departureTime || "-"} />
                    <InfoBox label="Arrival Time" value={flight.arrivalTime || "-"} />
                    <InfoBox label="Duration" value={flight.duration || "-"} />
                    <InfoBox label="Class" value={flight.classType || "-"} />
                    <InfoBox label="Baggage" value={flight.baggage || "-"} />
                  </div>

                  <div style={recordActionsStyle}>
                    <button
                      style={secondaryBtn}
                      onClick={() => openEditForm(flight)}
                    >
                      Edit Flight
                    </button>

                    <button
                      style={deleteBtnStyle}
                      onClick={() => handleDelete(flight.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

function InfoBox({ label, value }) {
  return (
    <div style={infoBoxStyle}>
      <div style={infoBoxLabelStyle}>{label}</div>
      <div style={infoBoxValueStyle}>{value}</div>
    </div>
  );
}

/* ===================== COMMON STYLES ===================== */

const pageStyle = {
  minHeight: "100vh",
  background: "#f3f6fb",
  padding: "20px",
  fontFamily: "Arial, sans-serif",
};

const shellStyle = {
  display: "grid",
  gridTemplateColumns: "320px 1fr",
  gap: "24px",
  alignItems: "start",
};

const sidebarStyle = {
  minHeight: "calc(100vh - 40px)",
  background: "linear-gradient(180deg, #071847 0%, #0b1f63 100%)",
  borderRadius: "28px",
  padding: "24px",
  color: "#fff",
  display: "flex",
  flexDirection: "column",
  position: "sticky",
  top: "20px",
};

const brandStyle = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  marginBottom: "24px",
};

const brandIconStyle = {
  width: "58px",
  height: "58px",
  borderRadius: "18px",
  display: "grid",
  placeItems: "center",
  fontSize: "24px",
  background: "rgba(255,255,255,0.12)",
};

const sidebarSubText = {
  margin: 0,
  color: "rgba(255,255,255,0.75)",
  fontSize: "14px",
};

const profileBoxStyle = {
  background: "rgba(255,255,255,0.10)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: "24px",
  padding: "16px",
  display: "flex",
  alignItems: "center",
  gap: "14px",
  marginBottom: "26px",
};

const avatarStyle = {
  width: "58px",
  height: "58px",
  borderRadius: "18px",
  display: "grid",
  placeItems: "center",
  fontSize: "28px",
  fontWeight: 700,
  background: "linear-gradient(135deg, #2563eb, #4f46e5)",
};

const navListStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "14px",
};

const sidebarButtonStyle = {
  border: "none",
  background: "rgba(255,255,255,0.10)",
  color: "#fff",
  padding: "16px 18px",
  borderRadius: "18px",
  textAlign: "left",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "18px",
};

const sidebarButtonActiveStyle = {
  ...sidebarButtonStyle,
  background: "#ffffff",
  color: "#071847",
};

const viewSiteBtnStyle = {
  width: "100%",
  border: "none",
  background: "rgba(255,255,255,0.12)",
  color: "#fff",
  padding: "14px 16px",
  borderRadius: "16px",
  fontWeight: 700,
  cursor: "pointer",
  marginBottom: "12px",
};

const logoutBtnStyle = {
  width: "100%",
  border: "none",
  background: "#fee2e2",
  color: "#b91c1c",
  padding: "14px 16px",
  borderRadius: "16px",
  fontWeight: 700,
  cursor: "pointer",
};

const mainStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const topCardStyle = {
  background: "#fff",
  borderRadius: "28px",
  padding: "30px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "16px",
  flexWrap: "wrap",
};

const chipStyle = {
  display: "inline-block",
  background: "#eef4ff",
  color: "#2563eb",
  padding: "8px 14px",
  borderRadius: "999px",
  fontWeight: 700,
  fontSize: "13px",
  marginBottom: "12px",
};

const mainTitleStyle = {
  margin: "0 0 10px",
  fontSize: "42px",
  color: "#0f172a",
};

const mainTextStyle = {
  margin: 0,
  maxWidth: "900px",
  color: "#64748b",
  lineHeight: 1.8,
  fontSize: "18px",
};

const statsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "18px",
};

const statCardStyle = {
  borderRadius: "24px",
  padding: "24px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
};

const statNumberStyle = {
  margin: "12px 0",
  fontSize: "44px",
};

const statTextLight = {
  margin: 0,
  color: "rgba(255,255,255,0.88)",
  lineHeight: 1.7,
};

const cardStyle = {
  background: "#fff",
  borderRadius: "28px",
  padding: "28px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
};

const cardHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "16px",
  flexWrap: "wrap",
  marginBottom: "20px",
};

const sectionTitleStyle = {
  margin: "0 0 8px",
  fontSize: "30px",
  color: "#0f172a",
};

const sectionTextStyle = {
  margin: 0,
  color: "#64748b",
  lineHeight: 1.7,
};

const errorBoxStyle = {
  background: "#fef2f2",
  color: "#b91c1c",
  border: "1px solid #fecaca",
  padding: "12px 14px",
  borderRadius: "14px",
  marginBottom: "16px",
  fontWeight: 600,
};

const formGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "14px",
};

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  borderRadius: "14px",
  border: "1px solid #dbe3ef",
  outline: "none",
  fontSize: "14px",
  boxSizing: "border-box",
  background: "#fff",
};

const checkboxLabelStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "16px",
  fontWeight: 700,
};

const formActionStyle = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  flexWrap: "wrap",
  marginTop: "20px",
};

const primaryBtn = {
  border: "none",
  background: "#2563eb",
  color: "#fff",
  padding: "14px 18px",
  borderRadius: "14px",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "15px",
};

const secondaryBtn = {
  border: "none",
  background: "#eef4ff",
  color: "#2563eb",
  padding: "14px 18px",
  borderRadius: "14px",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "15px",
};

const filterGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 220px",
  gap: "14px",
};

const cardsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
  gap: "18px",
};

const emptyStateStyle = {
  background: "#fff",
  borderRadius: "28px",
  padding: "40px",
  textAlign: "center",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
};

const recordCardStyle = {
  background: "#fff",
  borderRadius: "28px",
  padding: "22px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
};

const recordTopStyle = {
  display: "flex",
  justifyContent: "space-between",
  gap: "12px",
  alignItems: "flex-start",
  marginBottom: "16px",
};

const recordBadgeRowStyle = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
  marginBottom: "12px",
};

const darkBadgeStyle = {
  background: "rgba(17,24,39,0.82)",
  color: "#fff",
  padding: "8px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
};

const goldBadgeStyle = {
  background: "#fef3c7",
  color: "#92400e",
  padding: "8px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
};

const recordTitleStyle = {
  margin: "0 0 6px",
  fontSize: "26px",
  color: "#0f172a",
};

const recordSubtitleStyle = {
  margin: 0,
  color: "#64748b",
  lineHeight: 1.6,
};

const statusBadgeStyle = {
  padding: "10px 14px",
  borderRadius: "999px",
  fontWeight: 700,
  fontSize: "13px",
};

const infoGridThreeStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "10px",
  marginBottom: "12px",
};

const infoGridTwoStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "10px",
  marginBottom: "14px",
};

const infoBoxStyle = {
  background: "#f8fafc",
  border: "1px solid #e2e8f0",
  borderRadius: "16px",
  padding: "12px",
};

const infoBoxLabelStyle = {
  fontSize: "12px",
  color: "#64748b",
  marginBottom: "6px",
};

const infoBoxValueStyle = {
  fontWeight: 700,
  color: "#0f172a",
};

const recordActionsStyle = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
};

const deleteBtnStyle = {
  border: "none",
  background: "#fee2e2",
  color: "#b91c1c",
  padding: "14px 18px",
  borderRadius: "14px",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "15px",
};

const loadingCardStyle = {
  background: "#fff",
  padding: "24px 28px",
  borderRadius: "18px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.08)",
  fontWeight: 700,
  color: "#0f172a",
};

export default AdminFlights;