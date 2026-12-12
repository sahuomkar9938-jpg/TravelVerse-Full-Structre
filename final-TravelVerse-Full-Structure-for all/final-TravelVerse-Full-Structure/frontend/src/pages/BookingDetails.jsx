import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import api from "../services/api";
import { cancelBooking } from "../services/bookingService";
import "../styles/booking-details.css";

function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [successMessage, setSuccessMessage] =
    useState("");
  const [cancelling, setCancelling] =
    useState(false);

  const fallbackImage =
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop";

  const loadBookingDetails = async () => {
    try {
      setLoading(true);
      setPageError("");

      const response = await api.get(`/bookings/${id}`);
      setBooking(response.data);
    } catch (err) {
      console.error(
        "Failed to fetch booking details:",
        err
      );

      const message =
        err?.response?.data?.message ||
        "Unable to load booking details right now.";

      setPageError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadBookingDetails();
    }
  }, [id]);

  const handleCancelBooking = async () => {
    if (!booking?.id) return;

    try {
      setCancelling(true);
      setPageError("");
      setSuccessMessage("");

      const updatedBooking = await cancelBooking(
        booking.id
      );

      setBooking((prev) => ({
        ...prev,
        ...(updatedBooking || {}),
        status:
          updatedBooking?.status ||
          "CANCELLED",
      }));

      setSuccessMessage(
        "Booking cancelled successfully."
      );
    } catch (err) {
      console.error(
        "Failed to cancel booking:",
        err
      );

      const message =
        err?.response?.data?.message ||
        "Failed to cancel booking.";

      setPageError(message);
    } finally {
      setCancelling(false);
    }
  };

  const displayBooking = useMemo(() => {
    if (!booking) return null;

    const rawType = booking.bookingType || "PACKAGE";

    let displayType = rawType;
    if (rawType === "PACKAGE") displayType = "Package";
    else if (rawType === "FLIGHT") displayType = "Flight";
    else if (rawType === "HOTEL") displayType = "Hotel";

    return {
      ...booking,
      displayType,
      image: booking.itemImage || fallbackImage,
      title: booking.itemName || "Travel Booking",
      guests: booking.guests || 1,
      rooms: booking.rooms || 1,
      totalAmount: Number(booking.totalAmount || 0),
      paymentMethod: booking.paymentMethod || "N/A",
      status: booking.status || "CONFIRMED",
      paymentStatus:
        booking.paymentStatus || "PAID",
    };
  }, [booking]);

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

  const formatDateTime = (date) => {
    if (!date) return "N/A";

    try {
      return new Date(date).toLocaleString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }
      );
    } catch {
      return date;
    }
  };

  return (
    <>
      <Navbar />

      <main className="booking-details-page">
        {loading ? (
          <div className="booking-details-shell">
            <div className="booking-details-loading">
              Loading booking details...
            </div>
          </div>
        ) : pageError && !displayBooking ? (
          <div className="booking-details-shell">
            <div className="booking-details-error-card">
              <h2>Booking details unavailable</h2>
              <p>{pageError}</p>
              <div className="booking-details-error-actions">
                <button
                  onClick={() => navigate("/bookings")}
                >
                  Back to Bookings
                </button>
              </div>
            </div>
          </div>
        ) : !displayBooking ? (
          <div className="booking-details-shell">
            <div className="booking-details-error-card">
              <h2>Booking not found</h2>
              <p>
                We could not find the booking you
                are looking for.
              </p>
              <div className="booking-details-error-actions">
                <button
                  onClick={() => navigate("/bookings")}
                >
                  Back to Bookings
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* ================= HERO ================= */}
            <section className="booking-details-hero">
              <div className="booking-details-hero-overlay" />

              <div className="booking-details-shell">
                <div className="booking-details-hero-card">
                  <div className="booking-details-hero-image-wrap">
                    <img
                      src={displayBooking.image}
                      alt={displayBooking.title}
                      className="booking-details-hero-image"
                    />
                  </div>

                  <div className="booking-details-hero-content">
                    <span className="booking-details-chip">
                      Booking Details
                    </span>

                    <div className="booking-details-top-row">
                      <div>
                        <h1>
                          {displayBooking.title}
                        </h1>
                        <p>
                          Booking ID #
                          {displayBooking.id}
                        </p>
                      </div>

                      <span
                        className={`booking-details-status ${
                          displayBooking.status.toLowerCase() ===
                          "cancelled"
                            ? "cancelled"
                            : "confirmed"
                        }`}
                      >
                        {displayBooking.status}
                      </span>
                    </div>

                    <div className="booking-details-meta">
                      <span>
                        {displayBooking.displayType}
                      </span>
                      <span>
                        Payment:{" "}
                        {
                          displayBooking.paymentStatus
                        }
                      </span>
                      <span>
                        Created:{" "}
                        {formatDateTime(
                          displayBooking.createdAt
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= MAIN ================= */}
            <section className="booking-details-main">
              <div className="booking-details-shell booking-details-layout">
                {/* LEFT */}
                <div className="booking-details-left">
                  {successMessage && (
                    <div className="booking-details-success">
                      {successMessage}
                    </div>
                  )}

                  {pageError && (
                    <div className="booking-details-inline-error">
                      {pageError}
                    </div>
                  )}

                  <div className="booking-details-card">
                    <div className="booking-details-card-head">
                      <span>Travel Summary</span>
                      <h2>
                        Your booking overview
                      </h2>
                    </div>

                    <div className="booking-details-grid">
                      <div className="booking-detail-box">
                        <span>Booking Type</span>
                        <strong>
                          {
                            displayBooking.displayType
                          }
                        </strong>
                      </div>

                      <div className="booking-detail-box">
                        <span>Guests</span>
                        <strong>
                          {displayBooking.guests}
                        </strong>
                      </div>

                      <div className="booking-detail-box">
                        <span>Rooms</span>
                        <strong>
                          {displayBooking.rooms}
                        </strong>
                      </div>

                      <div className="booking-detail-box">
                        <span>Payment Method</span>
                        <strong>
                          {
                            displayBooking.paymentMethod
                          }
                        </strong>
                      </div>

                      <div className="booking-detail-box">
                        <span>Check In</span>
                        <strong>
                          {formatDate(
                            displayBooking.checkIn
                          )}
                        </strong>
                      </div>

                      <div className="booking-detail-box">
                        <span>Check Out</span>
                        <strong>
                          {formatDate(
                            displayBooking.checkOut
                          )}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {displayBooking.specialRequests && (
                    <div className="booking-details-card">
                      <div className="booking-details-card-head">
                        <span>Special Note</span>
                        <h2>
                          Special requests shared
                          by you
                        </h2>
                      </div>

                      <div className="booking-special-note">
                        {displayBooking.specialRequests}
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT */}
                <aside className="booking-details-right">
                  <div className="booking-details-side-card highlight">
                    <span className="side-chip">
                      Booking Payment
                    </span>
                    <h3>
                      ₹
                      {displayBooking.totalAmount.toLocaleString()}
                    </h3>
                    <p>
                      This is the total amount
                      recorded for your booking in
                      TravelVerse.
                    </p>

                    <div className="booking-payment-status">
                      <div>
                        <span>Status</span>
                        <strong>
                          {displayBooking.status}
                        </strong>
                      </div>
                      <div>
                        <span>Payment</span>
                        <strong>
                          {
                            displayBooking.paymentStatus
                          }
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="booking-details-side-card">
                    <h3>Quick Actions</h3>

                    <div className="booking-quick-actions">
                      <button
                        className="primary-btn"
                        onClick={() =>
                          navigate("/bookings")
                        }
                      >
                        Back to My Bookings
                      </button>

                      {displayBooking.status !==
                      "CANCELLED" ? (
                        <button
                          className="danger-btn"
                          onClick={
                            handleCancelBooking
                          }
                          disabled={cancelling}
                        >
                          {cancelling
                            ? "Cancelling..."
                            : "Cancel Booking"}
                        </button>
                      ) : (
                        <button
                          className="muted-btn"
                          disabled
                        >
                          Booking Cancelled
                        </button>
                      )}

                      <button
                        className="secondary-btn"
                        onClick={() =>
                          navigate("/packages")
                        }
                      >
                        Explore More Packages
                      </button>
                    </div>
                  </div>
                </aside>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

export default BookingDetails;