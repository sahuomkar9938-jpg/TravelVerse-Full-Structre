import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import {
  getBookings,
  cancelBooking,
} from "../services/bookingService";
import "../styles/bookings.css";
import { generateBookingPDF } from "../utils/pdfGenerator";

function Bookings() {
  const location = useLocation();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [activeTab, setActiveTab] = useState("ALL");
  const [cancellingId, setCancellingId] =
    useState(null);

  const [successMessage, setSuccessMessage] =
    useState(
      location.state?.bookingSuccess
        ? `Booking confirmed successfully for ${
            location.state?.bookedItemName ||
            "your trip"
          }!`
        : ""
    );

  const loadBookings = async () => {
    try {
      setLoading(true);
      setPageError("");

      const data = await getBookings();
      setBookings(
        Array.isArray(data) ? data : []
      );
    } catch (err) {
      console.error(
        "Failed to fetch bookings:",
        err
      );

      const message =
        err?.response?.data?.message ||
        "Unable to load your bookings right now.";
      setPageError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    try {
      setCancellingId(bookingId);
      await cancelBooking(bookingId);

      setSuccessMessage(
        "Booking cancelled successfully."
      );

      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === bookingId
            ? {
                ...booking,
                status: "CANCELLED",
              }
            : booking
        )
      );
    } catch (err) {
      console.error(
        "Cancel booking failed:",
        err
      );
      alert(
        err?.response?.data?.message ||
          "Failed to cancel booking."
      );
    } finally {
      setCancellingId(null);
    }
  };

  const normalizedBookings = useMemo(() => {
    return bookings.map((booking) => {
      const rawType =
        booking.bookingType || "PACKAGE";

      let displayType = rawType;
      if (rawType === "PACKAGE") displayType = "Package";
      else if (rawType === "FLIGHT")
        displayType = "Flight";
      else if (rawType === "HOTEL")
        displayType = "Hotel";
      else displayType = rawType;

      return {
        ...booking,
        displayType,
      };
    });
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    if (activeTab === "ALL")
      return normalizedBookings;

    if (activeTab === "ACTIVE") {
      return normalizedBookings.filter(
        (booking) =>
          booking.status !== "CANCELLED"
      );
    }

    if (activeTab === "CANCELLED") {
      return normalizedBookings.filter(
        (booking) =>
          booking.status === "CANCELLED"
      );
    }

    return normalizedBookings;
  }, [normalizedBookings, activeTab]);

  const stats = useMemo(() => {
    const total = normalizedBookings.length;
    const active = normalizedBookings.filter(
      (b) => b.status !== "CANCELLED"
    ).length;
    const cancelled =
      normalizedBookings.filter(
        (b) => b.status === "CANCELLED"
      ).length;
    const totalSpent = normalizedBookings
      .filter((b) => b.status !== "CANCELLED")
      .reduce(
        (sum, b) => sum + Number(b.totalAmount || 0),
        0
      );

    return {
      total,
      active,
      cancelled,
      totalSpent,
    };
  }, [normalizedBookings]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    try {
      return new Date(date).toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      );
    } catch {
      return date;
    }
  };

  return (
    <>
      <Navbar />

      <main className="bookings-page">
        <div className="bookings-shell">
          {/* ================= TOPBAR ================= */}
          <section className="bookings-topbar">
            <div className="bookings-topbar-left">
              <span className="bookings-chip">
                My Travel Bookings
              </span>
              <h1>
                Track all your confirmed trips
                in one place
              </h1>
              <p>
                View your latest destination,
                flight and package reservations,
                payment details and booking
                status from your TravelVerse
                account.
              </p>
            </div>

            <div className="bookings-top-card">
              <h3>
                {stats.total} Booking
                {stats.total !== 1 ? "s" : ""}
              </h3>
              <p>
                Manage upcoming trips, review
                payment details and keep your
                entire travel history in one
                clean dashboard.
              </p>
              <button
                onClick={() =>
                  navigate("/destinations")
                }
              >
                Explore More Trips
              </button>
            </div>
          </section>

          {/* ================= SUCCESS / ERROR ================= */}
          {successMessage && (
            <div className="bookings-success">
              {successMessage}
            </div>
          )}

          {pageError && (
            <div className="bookings-error">
              {pageError}
            </div>
          )}

          {/* ================= STATS ================= */}
          <section className="bookings-stats-grid">
            <div className="booking-stat-card">
              <div className="booking-stat-icon blue">
                ✈️
              </div>
              <div>
                <h3>{stats.total}</h3>
                <p>Total Bookings</p>
              </div>
            </div>

            <div className="booking-stat-card">
              <div className="booking-stat-icon green">
                ✅
              </div>
              <div>
                <h3>{stats.active}</h3>
                <p>Active Trips</p>
              </div>
            </div>

            <div className="booking-stat-card">
              <div className="booking-stat-icon orange">
                ❌
              </div>
              <div>
                <h3>{stats.cancelled}</h3>
                <p>Cancelled</p>
              </div>
            </div>

            <div className="booking-stat-card dark">
              <div>
                <h3>
                  ₹
                  {stats.totalSpent.toLocaleString()}
                </h3>
                <p>Total Confirmed Spend</p>
              </div>
            </div>
          </section>

          {/* ================= TABS ================= */}
          <section className="bookings-tabs-section">
            <div className="bookings-tabs">
              <button
                className={`tab-btn ${
                  activeTab === "ALL"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActiveTab("ALL")
                }
              >
                All Bookings
              </button>

              <button
                className={`tab-btn ${
                  activeTab === "ACTIVE"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActiveTab("ACTIVE")
                }
              >
                Active
              </button>

              <button
                className={`tab-btn ${
                  activeTab === "CANCELLED"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActiveTab("CANCELLED")
                }
              >
                Cancelled
              </button>
            </div>
          </section>

          {/* ================= CONTENT ================= */}
          {loading ? (
            <div className="bookings-loading">
              Loading your bookings...
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="bookings-empty-state">
              <div className="empty-icon">
                🧳
              </div>
              <h2>No bookings found</h2>
              <p>
                You haven’t booked any trip yet.
                Start exploring destinations,
                flights or holiday packages and
                create your first TravelVerse
                booking.
              </p>
              <button
                onClick={() =>
                  navigate("/destinations")
                }
              >
                Explore Destinations
              </button>
            </div>
          ) : (
            <section className="bookings-list">
              {filteredBookings.map((booking) => (
                <div
                  className="booking-card"
                  key={booking.id}
                >
                  <div className="booking-card-image">
                    <img
                      src={
                        booking.itemImage ||
                        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop"
                      }
                      alt={
                        booking.itemName ||
                        "Travel booking"
                      }
                    />
                  </div>

                  <div className="booking-card-content">
                    <div className="booking-card-top">
                      <div>
                        <span className="booking-type-badge">
                          {booking.displayType}
                        </span>
                        <h3>
                          {booking.itemName ||
                            "Travel Booking"}
                        </h3>
                        <p>
                          Booking ID #
                          {booking.id}
                        </p>
                      </div>

                      <span
                        className={`booking-status ${
                          (
                            booking.status || ""
                          ).toLowerCase() ===
                          "cancelled"
                            ? "cancelled"
                            : "upcoming"
                        }`}
                      >
                        {booking.status ||
                          "CONFIRMED"}
                      </span>
                    </div>

                    <div className="booking-info-grid">
                      <div>
                        <span>Guests</span>
                        <strong>
                          {booking.guests || 1}
                        </strong>
                      </div>

                      <div>
                        <span>Rooms</span>
                        <strong>
                          {booking.rooms || 1}
                        </strong>
                      </div>

                      <div>
                        <span>Payment</span>
                        <strong>
                          {booking.paymentMethod ||
                            "N/A"}
                        </strong>
                      </div>

                      <div>
                        <span>Check In</span>
                        <strong>
                          {formatDate(
                            booking.checkIn
                          )}
                        </strong>
                      </div>

                      <div>
                        <span>Check Out</span>
                        <strong>
                          {formatDate(
                            booking.checkOut
                          )}
                        </strong>
                      </div>

                      <div>
                        <span>Total</span>
                        <strong>
                          ₹
                          {Number(
                            booking.totalAmount || 0
                          ).toLocaleString()}
                        </strong>
                      </div>
                    </div>

                    {booking.specialRequests && (
                      <div className="route-strip">
                        <div>
                          <span>
                            Special Requests
                          </span>
                          <strong>
                            {
                              booking.specialRequests
                            }
                          </strong>
                        </div>
                      </div>
                    )}

                    <div className="booking-actions">
                      <button
                        className="action-btn secondary"
                        onClick={() =>
                          navigate(
                            `/bookings/${booking.id}`
                          )
                        }
                      >
                        View Details
                      </button>
                      <button
  className="action-btn primary"
  onClick={() => generateBookingPDF(booking)}
>
  📄 Download Ticket
</button>

                      {booking.status !==
                      "CANCELLED" ? (
                        <button
                          className="action-btn danger"
                          onClick={() =>
                            handleCancel(
                              booking.id
                            )
                          }
                          disabled={
                            cancellingId ===
                            booking.id
                          }
                        >
                          {cancellingId ===
                          booking.id
                            ? "Cancelling..."
                            : "Cancel Booking"}
                        </button>
                      ) : (
                        <button className="action-btn muted">
                          Cancelled
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Bookings;