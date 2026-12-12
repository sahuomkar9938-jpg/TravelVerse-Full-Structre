import { getDashboardStats } from "../services/dashboardService";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";



function AdminDashboard() {
  const navigate = useNavigate();

  const [adminName, setAdminName] = useState("TravelVerse Admin");
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState(null);

  useEffect(() => {

  const loadDashboard = async () => {

    const isAdminLoggedIn =
      localStorage.getItem("adminLoggedIn") === "true";

    if (!isAdminLoggedIn) {
      navigate("/admin-login");
      return;
    }

    try {

      const adminUser = JSON.parse(
        localStorage.getItem("adminUser") || "{}"
      );

      setAdminName(adminUser.name || "TravelVerse Admin");

      const dashboardData = await getDashboardStats();

      setStats(dashboardData);

    } catch (error) {

      console.error(error);

      setStats(null);

    } finally {

      setLoading(false);

    }

  };

  loadDashboard();

}, [navigate]);
     

  const dashboardStats = stats || {

totalHotels:0,

totalFlights:0,

totalPackages:0,

totalBookings:0,

activeHotels:0,

activeFlights:0,

activePackages:0,

confirmedBookings:0,

pendingBookings:0,

featuredHotels:0,

featuredPackages:0,

totalRevenue:0

};

 const recentBookings = [];

  const quickActions = [
    {
      title: "Manage Hotels",
      desc: "Add, edit, pause or remove hotel listings.",
      button: "Open Hotels",
      onClick: () => navigate("/admin-hotels"),
      accent: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Manage Flights",
      desc: "Update airline routes, fare, baggage and schedules.",
      button: "Open Flights",
      onClick: () => navigate("/admin-flights"),
      accent: "#0f766e",
      bg: "#ecfeff",
    },
    {
      title: "Manage Packages",
      desc: "Control holiday packages, pricing and discounts.",
      button: "Open Packages",
      onClick: () => navigate("/admin-packages"),
      accent: "#7c3aed",
      bg: "#f5f3ff",
    },
    {
      title: "Manage Bookings",
      desc: "Track customer bookings, payment and booking status.",
      button: "Open Bookings",
      onClick: () => navigate("/admin-bookings"),
      accent: "#b45309",
      bg: "#fffbeb",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminUser");
    navigate("/admin-login");
  };

  if (loading) {
    return (
      <div style={pageStyle}>
        <div style={loadingCardStyle}>
          Loading Admin Dashboard...
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={shellStyle}>
        {/* ===================== SIDEBAR ===================== */}
        <aside style={sidebarStyle}>
          <div>
            <div style={brandStyle}>
              <div style={brandIconStyle}>✈</div>
              <div>
                <h2 style={{ margin: 0, fontSize: "28px" }}>
                  TravelVerse
                </h2>
                <p style={sidebarSubText}>
                  Admin Control Panel
                </p>
              </div>
            </div>

            <div style={profileBoxStyle}>
              <div style={avatarStyle}>A</div>
              <div>
                <h4 style={{ margin: "0 0 4px" }}>
                  {adminName}
                </h4>
                <p style={sidebarSubText}>Super Admin</p>
              </div>
            </div>

            <div style={navListStyle}>
              <button style={sidebarButtonActiveStyle}>
                Dashboard
              </button>

              <button
                style={sidebarButtonStyle}
                onClick={() => navigate("/admin-hotels")}
              >
                Manage Hotels
              </button>

              <button
                style={sidebarButtonStyle}
                onClick={() => navigate("/admin-flights")}
              >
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

        {/* ===================== MAIN ===================== */}
        <main style={mainStyle}>
          {/* HERO */}
          <section style={heroCardStyle}>
            <div style={heroLeftStyle}>
              <span style={chipStyle}>
                TravelVerse Admin Dashboard
              </span>
              <h1 style={heroTitleStyle}>
                Welcome back, {adminName}
              </h1>
              <p style={heroTextStyle}>
                Manage your travel platform from one place.
                Control hotel inventory, flights, holiday
                packages, bookings, payment tracking and
                overall platform operations with a clean
                professional admin workspace.
              </p>

              <div style={heroActionsStyle}>
                <button
                  style={primaryBtn}
                  onClick={() => navigate("/admin-bookings")}
                >
                  Open Bookings
                </button>

                <button
                  style={secondaryBtn}
                  onClick={() => navigate("/admin-hotels")}
                >
                  Manage Hotels
                </button>
              </div>
            </div>

            <div style={heroRightGridStyle}>
              <div style={miniStatCardBlue}>
                <span>Total Revenue</span>
                <h3 style={miniStatNumberStyle}>
                  ₹{dashboardStats.totalRevenue}
                </h3>
                <p style={miniStatTextLight}>
                  Collected from paid bookings
                </p>
              </div>

              <div style={miniStatCardDark}>
                <span>Total Bookings</span>
                <h3 style={miniStatNumberStyle}>
                  {dashboardStats.totalBookings}
                </h3>
                <p style={miniStatTextLight}>
                  Managed booking records
                </p>
              </div>
            </div>
          </section>

          {/* MAIN STATS */}
          <section style={statsGridStyle}>
            <div
              style={{
                ...statCardStyle,
                background: "#2563eb",
                color: "#fff",
              }}
            >
              <span>Total Hotels</span>
              <h3 style={statNumberStyle}>
                {dashboardStats.totalHotels}
              </h3>
              <p style={statTextLight}>
                {dashboardStats.activeHotels} active hotel
                listings
              </p>
            </div>

            <div
              style={{
                ...statCardStyle,
                background: "#0f766e",
                color: "#fff",
              }}
            >
              <span>Total Flights</span>
              <h3 style={statNumberStyle}>
                {dashboardStats.totalFlights}
              </h3>
              <p style={statTextLight}>
                {dashboardStats.activeFlights} active flight
                listings
              </p>
            </div>

            <div
              style={{
                ...statCardStyle,
                background: "#7c3aed",
                color: "#fff",
              }}
            >
              <span>Total Packages</span>
              <h3 style={statNumberStyle}>
                {dashboardStats.totalPackages}
              </h3>
              <p style={statTextLight}>
                {dashboardStats.activePackages} active
                packages
              </p>
            </div>

            <div
              style={{
                ...statCardStyle,
                background: "#111827",
                color: "#fff",
              }}
            >
              <span>Total Bookings</span>
              <h3 style={statNumberStyle}>
                {dashboardStats.totalBookings}
              </h3>
              <p style={statTextLight}>
                {dashboardStats.confirmedBookings} confirmed
                bookings
              </p>
            </div>
          </section>

          {/* SECONDARY STATS */}
          <section style={secondaryStatsGridStyle}>
            <div style={whiteStatCardStyle}>
              <div style={whiteStatTopStyle}>
                <span style={whiteStatLabelStyle}>
                  Pending Bookings
                </span>
                <span style={badgeOrangeStyle}>Live</span>
              </div>
              <h3 style={whiteStatNumberStyle}>
                {dashboardStats.pendingBookings}
              </h3>
              <p style={whiteStatTextStyle}>
                Bookings waiting for confirmation or next
                action from admin.
              </p>
            </div>

            <div style={whiteStatCardStyle}>
              <div style={whiteStatTopStyle}>
                <span style={whiteStatLabelStyle}>
                  Featured Hotels
                </span>
                <span style={badgeBlueStyle}>Hotels</span>
              </div>
              <h3 style={whiteStatNumberStyle}>
                {dashboardStats.featuredHotels}
              </h3>
              <p style={whiteStatTextStyle}>
                Hotels currently marked as featured in the
                platform.
              </p>
            </div>

            <div style={whiteStatCardStyle}>
              <div style={whiteStatTopStyle}>
                <span style={whiteStatLabelStyle}>
                  Featured Packages
                </span>
                <span style={badgePurpleStyle}>Packages</span>
              </div>
              <h3 style={whiteStatNumberStyle}>
                {dashboardStats.featuredPackages}
              </h3>
              <p style={whiteStatTextStyle}>
                Premium packages highlighted for users on the
                site.
              </p>
            </div>
          </section>

          {/* QUICK ACTIONS */}
          <section style={cardStyle}>
            <div style={sectionHeaderStyle}>
              <div>
                <span style={chipStyle}>Quick Actions</span>
                <h2 style={sectionTitleStyle}>
                  Jump directly into admin modules
                </h2>
                <p style={sectionTextStyle}>
                  Open the exact admin area you want to work
                  on without leaving the admin system.
                </p>
              </div>
            </div>

            <div style={actionGridStyle}>
              {quickActions.map((item) => (
                <div
                  key={item.title}
                  style={{
                    ...actionCardStyle,
                    background: item.bg,
                  }}
                >
                  <div
                    style={{
                      ...actionIconStyle,
                      color: item.accent,
                      borderColor: `${item.accent}22`,
                    }}
                  >
                    ✦
                  </div>

                  <h3 style={actionTitleStyle}>{item.title}</h3>
                  <p style={actionTextStyle}>{item.desc}</p>

                  <button
                    style={{
                      ...actionButtonStyle,
                      background: item.accent,
                    }}
                    onClick={item.onClick}
                  >
                    {item.button}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* RECENT BOOKINGS + PLATFORM OVERVIEW */}
          <section style={dashboardBottomGridStyle}>
            {/* Recent Bookings */}
            <div style={cardStyle}>
              <div style={sectionHeaderStyle}>
                <div>
                  <span style={chipStyle}>Recent Bookings</span>
                  <h2 style={sectionTitleStyle}>
                    Latest booking activity
                  </h2>
                  <p style={sectionTextStyle}>
                    A quick preview of the most recent booking
                    records in the system.
                  </p>
                </div>

                <button
                  style={secondaryBtn}
                  onClick={() => navigate("/admin-bookings")}
                >
                  View All Bookings
                </button>
              </div>

              {recentBookings.length === 0 ? (
                <div style={emptyStateStyle}>
                  <h3 style={{ margin: "0 0 8px" }}>
                    No bookings available
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      color: "#6b7280",
                    }}
                  >
                    Booking records will appear here once
                    available.
                  </p>
                </div>
              ) : (
                <div style={bookingListStyle}>
                  {recentBookings.map((booking) => (
                    <div
                      key={booking.id}
                      style={bookingRowStyle}
                    >
                      <div style={bookingRowLeftStyle}>
                        <div style={bookingAvatarStyle}>
                          {booking.customerName?.[0] || "B"}
                        </div>

                        <div>
                          <h4 style={bookingRowTitleStyle}>
                            {booking.customerName}
                          </h4>
                          <p style={bookingRowTextStyle}>
                            {booking.bookingTitle}
                          </p>
                          <p style={bookingRowMetaStyle}>
                            {booking.bookingType} •{" "}
                            {booking.destination} •{" "}
                            {booking.travelDate}
                          </p>
                        </div>
                      </div>

                      <div style={bookingRowRightStyle}>
                        <div
                          style={{
                            ...tableBadgeStyle,
                            background:
                              booking.bookingStatus ===
                              "Confirmed"
                                ? "#dcfce7"
                                : booking.bookingStatus ===
                                  "Pending"
                                ? "#fef3c7"
                                : booking.bookingStatus ===
                                  "Completed"
                                ? "#dbeafe"
                                : "#fee2e2",
                            color:
                              booking.bookingStatus ===
                              "Confirmed"
                                ? "#166534"
                                : booking.bookingStatus ===
                                  "Pending"
                                ? "#92400e"
                                : booking.bookingStatus ===
                                  "Completed"
                                ? "#1d4ed8"
                                : "#b91c1c",
                          }}
                        >
                          {booking.bookingStatus}
                        </div>

                        <div style={bookingAmountStyle}>
                          ₹{booking.amount}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Platform Overview */}
            <div style={cardStyle}>
              <div style={sectionHeaderStyle}>
                <div>
                  <span style={chipStyle}>Platform Overview</span>
                  <h2 style={sectionTitleStyle}>
                    Admin performance summary
                  </h2>
                  <p style={sectionTextStyle}>
                    A compact view of your current inventory
                    and booking status.
                  </p>
                </div>
              </div>

              <div style={overviewListStyle}>
                <OverviewRow
                  label="Hotels Inventory"
                  value={dashboardStats.totalHotels}
                  sub={`${dashboardStats.activeHotels} active listings`}
                />
                <OverviewRow
                  label="Flights Inventory"
                  value={dashboardStats.totalFlights}
                  sub={`${dashboardStats.activeFlights} active listings`}
                />
                <OverviewRow
                  label="Holiday Packages"
                  value={dashboardStats.totalPackages}
                  sub={`${dashboardStats.activePackages} active packages`}
                />
                <OverviewRow
                  label="Total Booking Records"
                  value={dashboardStats.totalBookings}
                  sub={`${dashboardStats.confirmedBookings} confirmed`}
                />
                <OverviewRow
                  label="Pending Booking Requests"
                  value={dashboardStats.pendingBookings}
                  sub="Needs admin review or confirmation"
                />
                <OverviewRow
                  label="Paid Revenue"
                  value={`₹${dashboardStats.totalRevenue}`}
                  sub="Calculated from paid bookings"
                />
              </div>

              <div style={overviewActionWrapStyle}>
                <button
                  style={primaryBtn}
                  onClick={() => navigate("/admin-hotels")}
                >
                  Manage Inventory
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function OverviewRow({ label, value, sub }) {
  return (
    <div style={overviewRowStyle}>
      <div>
        <h4 style={overviewLabelStyle}>{label}</h4>
        <p style={overviewSubStyle}>{sub}</p>
      </div>
      <div style={overviewValueStyle}>{value}</div>
    </div>
  );
}

/* ===================== STYLES ===================== */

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
  background:
    "linear-gradient(180deg, #071847 0%, #0b1f63 100%)",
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
  background:
    "linear-gradient(135deg, #2563eb, #4f46e5)",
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

const heroCardStyle = {
  background: "#fff",
  borderRadius: "30px",
  padding: "30px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
  display: "grid",
  gridTemplateColumns: "1.4fr 0.9fr",
  gap: "18px",
  alignItems: "stretch",
};

const heroLeftStyle = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const heroTitleStyle = {
  margin: "0 0 12px",
  fontSize: "42px",
  color: "#0f172a",
};

const heroTextStyle = {
  margin: 0,
  color: "#64748b",
  lineHeight: 1.9,
  fontSize: "17px",
  maxWidth: "900px",
};

const heroActionsStyle = {
  display: "flex",
  gap: "12px",
  flexWrap: "wrap",
  marginTop: "22px",
};

const heroRightGridStyle = {
  display: "grid",
  gap: "16px",
};

const miniStatCardBlue = {
  borderRadius: "24px",
  padding: "22px",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 10px 30px rgba(37,99,235,0.20)",
};

const miniStatCardDark = {
  borderRadius: "24px",
  padding: "22px",
  background: "#111827",
  color: "#fff",
  boxShadow: "0 10px 30px rgba(17,24,39,0.18)",
};

const miniStatNumberStyle = {
  margin: "12px 0",
  fontSize: "36px",
};

const miniStatTextLight = {
  margin: 0,
  color: "rgba(255,255,255,0.88)",
  lineHeight: 1.7,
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

const statsGridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(230px, 1fr))",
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

const secondaryStatsGridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "18px",
};

const whiteStatCardStyle = {
  background: "#fff",
  borderRadius: "24px",
  padding: "24px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
};

const whiteStatTopStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "12px",
  marginBottom: "12px",
};

const whiteStatLabelStyle = {
  color: "#64748b",
  fontWeight: 700,
};

const whiteStatNumberStyle = {
  margin: "0 0 8px",
  fontSize: "36px",
  color: "#0f172a",
};

const whiteStatTextStyle = {
  margin: 0,
  color: "#64748b",
  lineHeight: 1.8,
};

const badgeOrangeStyle = {
  background: "#ffedd5",
  color: "#c2410c",
  padding: "8px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
};

const badgeBlueStyle = {
  background: "#dbeafe",
  color: "#1d4ed8",
  padding: "8px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
};

const badgePurpleStyle = {
  background: "#ede9fe",
  color: "#7c3aed",
  padding: "8px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
};

const cardStyle = {
  background: "#fff",
  borderRadius: "28px",
  padding: "28px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
};

const sectionHeaderStyle = {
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

const actionGridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "16px",
};

const actionCardStyle = {
  borderRadius: "24px",
  padding: "22px",
  border: "1px solid rgba(15,23,42,0.05)",
};

const actionIconStyle = {
  width: "52px",
  height: "52px",
  borderRadius: "16px",
  display: "grid",
  placeItems: "center",
  fontSize: "24px",
  marginBottom: "16px",
  background: "#fff",
  border: "1px solid",
};

const actionTitleStyle = {
  margin: "0 0 8px",
  fontSize: "22px",
  color: "#0f172a",
};

const actionTextStyle = {
  margin: "0 0 18px",
  color: "#64748b",
  lineHeight: 1.8,
};

const actionButtonStyle = {
  border: "none",
  color: "#fff",
  padding: "12px 16px",
  borderRadius: "14px",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "14px",
};

const dashboardBottomGridStyle = {
  display: "grid",
  gridTemplateColumns: "1.15fr 0.85fr",
  gap: "20px",
};

const bookingListStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "14px",
};

const bookingRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "14px",
  padding: "16px",
  borderRadius: "20px",
  background: "#f8fafc",
  border: "1px solid #e2e8f0",
};

const bookingRowLeftStyle = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  minWidth: 0,
};

const bookingAvatarStyle = {
  width: "52px",
  height: "52px",
  borderRadius: "16px",
  background:
    "linear-gradient(135deg, #2563eb, #4f46e5)",
  color: "#fff",
  display: "grid",
  placeItems: "center",
  fontWeight: 700,
  fontSize: "20px",
  flexShrink: 0,
};

const bookingRowTitleStyle = {
  margin: "0 0 4px",
  color: "#0f172a",
  fontSize: "18px",
};

const bookingRowTextStyle = {
  margin: "0 0 4px",
  color: "#475569",
  lineHeight: 1.6,
};

const bookingRowMetaStyle = {
  margin: 0,
  color: "#64748b",
  fontSize: "13px",
};

const bookingRowRightStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: "10px",
  flexShrink: 0,
};

const tableBadgeStyle = {
  padding: "8px 12px",
  borderRadius: "999px",
  fontWeight: 700,
  fontSize: "12px",
};

const bookingAmountStyle = {
  fontWeight: 800,
  color: "#0f172a",
  fontSize: "18px",
};

const overviewListStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "14px",
};

const overviewRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "14px",
  padding: "16px",
  borderRadius: "20px",
  background: "#f8fafc",
  border: "1px solid #e2e8f0",
};

const overviewLabelStyle = {
  margin: "0 0 4px",
  color: "#0f172a",
  fontSize: "17px",
};

const overviewSubStyle = {
  margin: 0,
  color: "#64748b",
  fontSize: "13px",
  lineHeight: 1.6,
};

const overviewValueStyle = {
  fontWeight: 800,
  color: "#0f172a",
  fontSize: "18px",
  flexShrink: 0,
};

const overviewActionWrapStyle = {
  marginTop: "18px",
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

const emptyStateStyle = {
  background: "#fff",
  borderRadius: "22px",
  padding: "32px",
  textAlign: "center",
  border: "1px dashed #dbe3ef",
};

const loadingCardStyle = {
  background: "#fff",
  padding: "24px 28px",
  borderRadius: "18px",
  boxShadow: "0 10px 30px rgba(15,23,42,0.08)",
  fontWeight: 700,
  color: "#0f172a",
};

export default AdminDashboard;