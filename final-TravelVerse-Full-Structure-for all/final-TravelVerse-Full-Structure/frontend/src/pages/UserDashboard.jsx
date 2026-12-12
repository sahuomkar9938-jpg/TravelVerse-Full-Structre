import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/userDashboard.css";

function UserDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [userName, setUserName] = useState("Traveler");

  useEffect(() => {
    const isLoggedIn =
      localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    const savedBookings = JSON.parse(
      localStorage.getItem("travelverseBookings") ||
        "[]"
    );

    const savedUserName =
      localStorage.getItem("userName") || "Traveler";

    setBookings(savedBookings);
    setUserName(savedUserName);
  }, [navigate]);

  const dashboardStats = useMemo(() => {
    const totalBookings = bookings.length;

    const upcomingTrips = bookings.filter(
      (booking) =>
        (booking.status || "Upcoming") === "Upcoming"
    ).length;

    const completedTrips = bookings.filter(
      (booking) => booking.status === "Completed"
    ).length;

    const cancelledTrips = bookings.filter(
      (booking) => booking.status === "Cancelled"
    ).length;

    const totalSpent = bookings.reduce(
      (sum, booking) =>
        sum + Number(booking.totalAmount || 0),
      0
    );

    const totalSavings = bookings.reduce(
      (sum, booking) => {
        if (booking.couponApplied) return sum + 500;
        return sum;
      },
      0
    );

    const flightCount = bookings.filter(
      (booking) => booking.bookingType === "Flight"
    ).length;

    const hotelCount = bookings.filter(
      (booking) => booking.bookingType === "Hotel"
    ).length;

    const packageCount = bookings.filter(
      (booking) => booking.bookingType === "Package"
    ).length;

    return {
      totalBookings,
      upcomingTrips,
      completedTrips,
      cancelledTrips,
      totalSpent,
      totalSavings,
      flightCount,
      hotelCount,
      packageCount,
    };
  }, [bookings]);

  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort(
        (a, b) =>
          new Date(b.bookedAt || 0) -
          new Date(a.bookedAt || 0)
      )
      .slice(0, 4);
  }, [bookings]);

  return (
    <>
      <Navbar />

      <main className="user-dashboard-page">
        <div className="user-dashboard-shell">
          {/* ================= HERO ================= */}
          <section className="dashboard-hero">
            <div className="dashboard-hero-left">
              <span className="dashboard-chip">
                User Dashboard
              </span>
              <h1>
                Welcome back, {userName}
              </h1>
              <p>
                Manage your trips, bookings,
                spending and travel activity from
                one clean dashboard. Track upcoming
                journeys, completed stays and your
                recent bookings with TravelVerse.
              </p>

              <div className="dashboard-hero-tags">
                <span>Flights</span>
                <span>Hotels</span>
                <span>Packages</span>
                <span>My Trips</span>
              </div>
            </div>

            <div className="dashboard-hero-right">
              <div className="dashboard-highlight-card">
                <span className="highlight-label">
                  Travel Summary
                </span>
                <h3>
                  {dashboardStats.totalBookings} Total
                  Bookings
                </h3>
                <p>
                  Your dashboard is now connected to
                  live booking data from checkout and
                  My Trips.
                </p>
                <button
                  onClick={() =>
                    navigate("/bookings")
                  }
                >
                  Open My Bookings
                </button>
              </div>
            </div>
          </section>

          {/* ================= STATS ================= */}
          <section className="dashboard-stats-grid">
            <div className="dashboard-stat-card">
              <div className="stat-icon blue">
                ✈️
              </div>
              <div>
                <h3>
                  {dashboardStats.totalBookings}
                </h3>
                <p>Total Bookings</p>
              </div>
            </div>

            <div className="dashboard-stat-card">
              <div className="stat-icon green">
                🧳
              </div>
              <div>
                <h3>
                  {dashboardStats.upcomingTrips}
                </h3>
                <p>Upcoming Trips</p>
              </div>
            </div>

            <div className="dashboard-stat-card">
              <div className="stat-icon orange">
                ✅
              </div>
              <div>
                <h3>
                  {dashboardStats.completedTrips}
                </h3>
                <p>Completed Trips</p>
              </div>
            </div>

            <div className="dashboard-stat-card dark">
              <div>
                <h3>
                  {dashboardStats.cancelledTrips}
                </h3>
                <p>Cancelled</p>
              </div>
            </div>
          </section>

          {/* ================= MAIN GRID ================= */}
          <section className="dashboard-main-grid">
            {/* LEFT */}
            <div className="dashboard-left-column">
              {/* Recent bookings */}
              <div className="dashboard-card">
                <div className="dashboard-card-header">
                  <div>
                    <span className="section-chip">
                      Recent Bookings
                    </span>
                    <h2>Your latest trips</h2>
                    <p>
                      A quick view of your most
                      recent travel activity across
                      flights, hotels and packages.
                    </p>
                  </div>

                  <button
                    className="dashboard-btn secondary"
                    onClick={() =>
                      navigate("/bookings")
                    }
                  >
                    View All
                  </button>
                </div>

                {recentBookings.length === 0 ? (
                  <div className="dashboard-empty-box">
                    <div className="empty-icon">
                      ✈️
                    </div>
                    <h3>No bookings yet</h3>
                    <p>
                      Once you book a flight, hotel
                      or package, it will appear
                      here.
                    </p>
                    <button
                      className="dashboard-btn primary"
                      onClick={() =>
                        navigate("/flights")
                      }
                    >
                      Explore Trips
                    </button>
                  </div>
                ) : (
                  <div className="recent-bookings-list">
                    {recentBookings.map((booking) => (
                      <div
                        key={booking.bookingId}
                        className="recent-booking-card"
                      >
                        <div className="recent-booking-image">
                          <img
                            src={
                              booking.image ||
                              "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1400&auto=format&fit=crop"
                            }
                            alt={booking.title}
                          />
                        </div>

                        <div className="recent-booking-content">
                          <div className="recent-booking-top">
                            <div>
                              <span className="booking-type-badge">
                                {booking.bookingType ||
                                  "Trip"}
                              </span>
                              <h3>
                                {booking.title}
                              </h3>
                              <p>
                                {booking.subtitle}
                              </p>
                            </div>

                            <div
                              className={`booking-status ${(
                                booking.status ||
                                "Upcoming"
                              ).toLowerCase()}`}
                            >
                              {booking.status ||
                                "Upcoming"}
                            </div>
                          </div>

                          <div className="recent-booking-meta">
                            <div>
                              <span>Date</span>
                              <strong>
                                {booking.date ||
                                  "N/A"}
                              </strong>
                            </div>
                            <div>
                              <span>Amount</span>
                              <strong>
                                ₹
                                {booking.totalAmount ||
                                  booking.baseFare ||
                                  0}
                              </strong>
                            </div>
                            <div>
                              <span>Booking ID</span>
                              <strong>
                                {booking.bookingId}
                              </strong>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Travel analytics */}
              <div className="dashboard-card">
                <div className="dashboard-card-header no-action">
                  <div>
                    <span className="section-chip">
                      Booking Analytics
                    </span>
                    <h2>Travel category breakdown</h2>
                    <p>
                      A simple overview of which
                      type of trips you’ve booked
                      most often.
                    </p>
                  </div>
                </div>

                <div className="analytics-grid">
                  <div className="analytics-box">
                    <h3>
                      {dashboardStats.flightCount}
                    </h3>
                    <p>Flight Bookings</p>
                  </div>

                  <div className="analytics-box">
                    <h3>
                      {dashboardStats.hotelCount}
                    </h3>
                    <p>Hotel Bookings</p>
                  </div>

                  <div className="analytics-box">
                    <h3>
                      {dashboardStats.packageCount}
                    </h3>
                    <p>Package Bookings</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <aside className="dashboard-right-column">
              <div className="dashboard-side-card premium">
                <span className="section-chip dark-chip">
                  Spending Summary
                </span>
                <h3>Travel wallet overview</h3>

                <div className="side-info-list">
                  <div>
                    <span>Total Spent</span>
                    <strong>
                      ₹{dashboardStats.totalSpent}
                    </strong>
                  </div>
                  <div>
                    <span>Total Savings</span>
                    <strong>
                      ₹{dashboardStats.totalSavings}
                    </strong>
                  </div>
                  <div>
                    <span>Upcoming Trips</span>
                    <strong>
                      {dashboardStats.upcomingTrips}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="dashboard-side-card">
                <span className="section-chip">
                  Quick Actions
                </span>
                <h3>Manage your account</h3>

                <div className="quick-actions-grid">
                  <button
                    onClick={() =>
                      navigate("/flights")
                    }
                  >
                    Book Flights
                  </button>

                  <button
                    onClick={() =>
                      navigate("/hotels")
                    }
                  >
                    Book Hotels
                  </button>

                  <button
                    onClick={() =>
                      navigate("/packages")
                    }
                  >
                    Explore Packages
                  </button>

                  <button
                    onClick={() =>
                      navigate("/profile")
                    }
                  >
                    My Profile
                  </button>
                </div>
              </div>

              <div className="dashboard-side-card">
                <span className="section-chip">
                  Account Snapshot
                </span>
                <h3>TravelVerse profile summary</h3>

                <ul className="dashboard-list">
                  <li>
                    Total trips booked:
                    <strong>
                      {dashboardStats.totalBookings}
                    </strong>
                  </li>
                  <li>
                    Flights booked:
                    <strong>
                      {dashboardStats.flightCount}
                    </strong>
                  </li>
                  <li>
                    Hotels booked:
                    <strong>
                      {dashboardStats.hotelCount}
                    </strong>
                  </li>
                  <li>
                    Packages booked:
                    <strong>
                      {dashboardStats.packageCount}
                    </strong>
                  </li>
                </ul>
              </div>
            </aside>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default UserDashboard;